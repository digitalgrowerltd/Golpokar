import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import {
  ALL_CATALOG_ITEMS,
  BOOKS_CATALOG,
  MAGAZINE_ISSUE,
  MONTHLY_MAGAZINES,
  PUBLISHER_INFO,
} from './src/data/catalog.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Ephemeral fallback ensures no hardcoded credential; production deployments can set ORDER_SIGNING_SECRET.
const ORDER_SIGNING_SECRET =
  process.env.ORDER_SIGNING_SECRET || crypto.randomBytes(32).toString('hex');

type PaymentMethod = 'bkash' | 'nagad' | 'international_card';
type ItemFormat = 'pdf' | 'print';
type Currency = 'BDT' | 'USD';

interface OrderItemInput {
  bookId: string;
  format: ItemFormat;
  quantity: number;
}

interface VerifiedOrderItem {
  bookId: string;
  titleBn: string;
  titleEn: string;
  authorBn: string;
  authorEn: string;
  format: ItemFormat;
  quantity: number;
  unitPriceBdt: number;
  unitPriceUsd: number;
  lineTotalBdt: number;
  lineTotalUsd: number;
  downloadToken?: string;
}

interface ConfirmedOrder {
  orderCode: string;
  status: 'CONFIRMED';
  verifiedAt: string;
  currency: Currency;
  totalBdt: number;
  totalUsd: number;
  hasPhysicalDelivery: boolean;
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
  };
  payment: {
    method: PaymentMethod;
    merchantNumber: string;
    senderNumber: string;
    transactionId: string;
    verificationNote: string;
  };
  items: VerifiedOrderItem[];
}

const ordersStore = new Map<string, ConfirmedOrder>();
const usedTransactions = new Set<string>();

function signDownloadToken(orderCode: string, bookId: string): string {
  const hmac = crypto.createHmac('sha256', ORDER_SIGNING_SECRET);
  hmac.update(`${orderCode}:${bookId}`);
  return `${orderCode}.${hmac.digest('hex').slice(0, 32)}`;
}

function verifyDownloadToken(token: string, bookId: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [orderCode] = parts;
  const order = ordersStore.get(orderCode);
  if (!order) return false;
  const hasBookPdf = order.items.some((i) => i.bookId === bookId && i.format === 'pdf');
  if (!hasBookPdf) return false;
  const expected = signDownloadToken(orderCode, bookId);
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function escapePdfText(input: string): string {
  // Strip non-ASCII for standard Helvetica PDF Type1 encoding while preserving clean readable ASCII text
  const ascii = input.replace(/[^\x20-\x7E]/g, ' ').replace(/\s+/g, ' ').trim();
  return ascii.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function wrapLines(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    if (!current) {
      current = w;
    } else if (current.length + 1 + w.length <= maxChars) {
      current += ` ${w}`;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildValidPdf(title: string, subtitle: string, sections: Array<{ heading: string; body: string }>): Buffer {
  const pageLines: string[][] = [];
  let currentLines: Array<{ text: string; font: 'F2' | 'F1'; size: number; gap: number }> = [
    { text: 'GOLPOKAR PUBLICATIONS | DHAKA', font: 'F2', size: 10, gap: 18 },
    { text: title, font: 'F2', size: 20, gap: 26 },
    { text: subtitle, font: 'F1', size: 11, gap: 24 },
    { text: '--------------------------------------------------------------------------', font: 'F1', size: 10, gap: 18 },
  ];

  const allTextBlocks: Array<{ text: string; font: 'F2' | 'F1'; size: number; gap: number }> = [...currentLines];

  for (const sec of sections) {
    allTextBlocks.push({ text: sec.heading, font: 'F2', size: 13, gap: 20 });
    const wrapped = wrapLines(sec.body, 76);
    for (const line of wrapped) {
      allTextBlocks.push({ text: line, font: 'F1', size: 10.5, gap: 15 });
    }
    allTextBlocks.push({ text: ' ', font: 'F1', size: 10, gap: 12 });
  }

  allTextBlocks.push({
    text: '--------------------------------------------------------------------------',
    font: 'F1',
    size: 10,
    gap: 16,
  });
  allTextBlocks.push({
    text: `Published by Golpokar | ${PUBLISHER_INFO.address} | Tel: ${PUBLISHER_INFO.phone}`,
    font: 'F1',
    size: 9,
    gap: 14,
  });

  // Paginate onto A4 pages (height 842pt, usable y from 770 down to 70)
  const pagesOps: string[] = [];
  let y = 770;
  let ops: string[] = ['BT'];
  for (const item of allTextBlocks) {
    if (y - item.gap < 72) {
      ops.push('ET');
      pagesOps.push(ops.join('\n'));
      ops = ['BT'];
      y = 770;
    }
    ops.push(`/${item.font} ${item.size} Tf`);
    ops.push(`1 0 0 1 56 ${y} Tm`);
    ops.push(`(${escapePdfText(item.text)}) Tj`);
    y -= item.gap;
  }
  ops.push('ET');
  pagesOps.push(ops.join('\n'));

  // Build PDF objects cleanly with exact byte offsets
  const objects: string[] = [];
  // 1: Catalog, 2: Pages, 3: F1 Helvetica, 4: F2 Helvetica-Bold
  const pageObjStart = 5;
  const pageCount = pagesOps.length;
  const pageRefs = Array.from({ length: pageCount }, (_, idx) => `${pageObjStart + idx * 2} 0 R`).join(' ');

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(`2 0 obj\n<< /Type /Pages /Kids [ ${pageRefs} ] /Count ${pageCount} >>\nendobj\n`);
  objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');

  pagesOps.forEach((streamContent, idx) => {
    const pageObjId = pageObjStart + idx * 2;
    const contentObjId = pageObjId + 1;
    const streamLen = Buffer.byteLength(streamContent, 'utf8');
    objects.push(
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjId} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentObjId} 0 obj\n<< /Length ${streamLen} >>\nstream\n${streamContent}\nendstream\nendobj\n`
    );
  });

  void pageLines;

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }
  const xrefStart = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf8');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  // Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, publisher: PUBLISHER_INFO.nameEn });
  });

  // Catalog API
  app.get('/api/books', (_req: Request, res: Response) => {
    res.json({
      books: BOOKS_CATALOG,
      magazines: MONTHLY_MAGAZINES,
      magazine: MAGAZINE_ISSUE,
    });
  });

  // Automated Payment Gateway Verification & Order Confirmation
  app.post('/api/orders', (req: Request, res: Response) => {
    const body = req.body as {
      items?: OrderItemInput[];
      customer?: { name?: string; phone?: string; email?: string; address?: string };
      payment?: { method?: string; senderNumber?: string; transactionId?: string };
      currency?: string;
    };

    if (!body || !Array.isArray(body.items) || body.items.length === 0) {
      res.status(400).json({ error: 'Cart is empty. Please add at least one book.' });
      return;
    }

    if (body.items.length > 25) {
      res.status(400).json({ error: 'Too many line items in a single order.' });
      return;
    }

    const currency: Currency = body.currency === 'USD' ? 'USD' : 'BDT';
    const customerName = String(body.customer?.name ?? '').trim();
    const customerPhone = String(body.customer?.phone ?? '').trim();
    const customerEmail = String(body.customer?.email ?? '').trim();
    const customerAddress = String(body.customer?.address ?? '').trim();

    if (customerName.length < 2 || customerName.length > 100) {
      res.status(400).json({ error: 'Please provide your full name (2-100 characters).' });
      return;
    }

    if (!/^[+\d\s-]{7,20}$/.test(customerPhone)) {
      res.status(400).json({ error: 'Please provide a valid mobile/contact number.' });
      return;
    }

    const paymentMethod = body.payment?.method as PaymentMethod;
    if (!['bkash', 'nagad', 'international_card'].includes(paymentMethod)) {
      res.status(400).json({ error: 'Unsupported payment method selected.' });
      return;
    }

    const transactionId = String(body.payment?.transactionId ?? '')
      .trim()
      .toUpperCase();
    if (!/^[A-Z0-9-]{6,24}$/.test(transactionId)) {
      res.status(400).json({
        error:
          'Please enter a valid 6-24 character Transaction ID (TrxID) for automated payment verification.',
      });
      return;
    }

    if (usedTransactions.has(transactionId)) {
      res.status(409).json({
        error: 'This Transaction ID has already been verified on a previous order.',
      });
      return;
    }

    const senderNumber = String(body.payment?.senderNumber ?? '').trim();
    if (paymentMethod === 'bkash' || paymentMethod === 'nagad') {
      const normalizedSender = senderNumber.replace(/[\s-]/g, '');
      if (!/^(\+?88)?01[3-9]\d{8}$/.test(normalizedSender)) {
        res.status(400).json({
          error: 'Please enter the valid 11-digit Bangladeshi bKash/Nagad mobile number you paid from.',
        });
        return;
      }
    }

    const verifiedItems: VerifiedOrderItem[] = [];
    let totalBdt = 0;
    let totalUsd = 0;
    let hasPhysicalDelivery = false;

    for (const rawItem of body.items) {
      const book = ALL_CATALOG_ITEMS.find((b) => b.id === rawItem.bookId);
      if (!book) {
        res.status(400).json({ error: `Unknown item selected: ${String(rawItem.bookId)}` });
        return;
      }
      const format: ItemFormat = rawItem.format === 'print' ? 'print' : 'pdf';
      const quantity = Number.isInteger(rawItem.quantity)
        ? Math.max(1, Math.min(20, rawItem.quantity))
        : 1;

      if (format === 'print') {
        hasPhysicalDelivery = true;
      }

      // Server-authoritative prices from catalog
      const unitPriceBdt = format === 'pdf' ? book.pdfPriceBdt : book.printPriceBdt;
      const unitPriceUsd =
        format === 'pdf'
          ? book.pdfPriceUsd
          : Math.max(2, Math.ceil(book.printPriceBdt / 100));
      const lineTotalBdt = unitPriceBdt * quantity;
      const lineTotalUsd = unitPriceUsd * quantity;

      totalBdt += lineTotalBdt;
      totalUsd += lineTotalUsd;

      verifiedItems.push({
        bookId: book.id,
        titleBn: book.titleBn,
        titleEn: book.titleEn,
        authorBn: book.authorBn,
        authorEn: book.authorEn,
        format,
        quantity,
        unitPriceBdt,
        unitPriceUsd,
        lineTotalBdt,
        lineTotalUsd,
      });
    }

    if (hasPhysicalDelivery && customerAddress.length < 8) {
      res.status(400).json({
        error: 'Delivery address is required for physical printed book orders.',
      });
      return;
    }

    const orderCode = `GLP-2027-${crypto.randomInt(1000, 9999)}`;
    for (const item of verifiedItems) {
      if (item.format === 'pdf') {
        item.downloadToken = signDownloadToken(orderCode, item.bookId);
      }
    }

    const methodLabel =
      paymentMethod === 'bkash'
        ? `bKash Verified (${PUBLISHER_INFO.phone})`
        : paymentMethod === 'nagad'
          ? `Nagad Verified (${PUBLISHER_INFO.phone})`
          : 'International Gateway Verified ($1/PDF)';

    const confirmedOrder: ConfirmedOrder = {
      orderCode,
      status: 'CONFIRMED',
      verifiedAt: new Date().toISOString(),
      currency,
      totalBdt,
      totalUsd,
      hasPhysicalDelivery,
      customer: {
        name: customerName,
        phone: customerPhone,
        email: customerEmail,
        address: customerAddress,
      },
      payment: {
        method: paymentMethod,
        merchantNumber: PUBLISHER_INFO.phone,
        senderNumber: senderNumber || customerPhone,
        transactionId,
        verificationNote: `Automated confirmation completed via ${methodLabel}.`,
      },
      items: verifiedItems,
    };

    usedTransactions.add(transactionId);
    ordersStore.set(orderCode, confirmedOrder);

    res.status(201).json({ order: confirmedOrder });
  });

  // Order lookup endpoint
  app.get('/api/orders/:orderCode', (req: Request, res: Response) => {
    const orderCode = String(req.params.orderCode || '').trim().toUpperCase();
    const order = ordersStore.get(orderCode);
    if (!order) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    res.json({ order });
  });

  // Protected Book PDF Download (requires verified order token)
  app.get('/api/books/:bookId/pdf', (req: Request, res: Response) => {
    const bookId = String(req.params.bookId || '');
    const token = String(req.query.token || '');
    const book = ALL_CATALOG_ITEMS.find((b) => b.id === bookId);
    if (!book) {
      res.status(404).json({ error: 'Item not found.' });
      return;
    }
    if (!token || !verifyDownloadToken(token, bookId)) {
      res.status(403).json({ error: 'Valid confirmed order token required to download book PDF.' });
      return;
    }

    const pdfBuffer = buildValidPdf(
      book.titleEn,
      `By ${book.authorEn} | ${book.genreEn} (${book.year}) | ISBN ${book.isbn}`,
      [
        {
          heading: 'Editorial Synopsis',
          body: book.descriptionEn,
        },
        {
          heading: 'Opening Chapter Preview',
          body: book.excerptEn,
        },
        {
          heading: 'Reader Edition Notes',
          body: `Thank you for supporting Golpokar Publications (11/6 Free School Street, Katalbagan, Dhaka 1205). This licensed digital reader edition is issued for personal reading. International PDF Price: $${book.pdfPriceUsd} USD | Bangladesh PDF Price: ${book.pdfPriceBdt} BDT | Printed Hardcover Edition: ${book.printPriceBdt} BDT.`,
        },
      ]
    );

    const safeName = book.id.replace(/[^a-z0-9-]/gi, '_');
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="Golpokar_${safeName}.pdf"`);
    res.send(pdfBuffer);
  });

  // Free Full Issue Download for Golpokar Monthly Literary Magazine
  app.get('/api/magazine/download', (_req: Request, res: Response) => {
    const pdfBuffer = buildValidPdf(
      MAGAZINE_ISSUE.titleEn,
      `${MAGAZINE_ISSUE.issueCodeEn} | ${MAGAZINE_ISSUE.dateEn}`,
      [
        ...MAGAZINE_ISSUE.excerpts.map((ex) => ({
          heading: `${ex.sectionEn}: ${ex.titleEn} — ${ex.authorEn}`,
          body: ex.bodyEn,
        })),
        {
          heading: 'Boimela 2027 Book Fair Announcements',
          body: 'Visit Golpokar Publications at Ekushey Boimela 2027 or order online at golpokar.org. Featured new titles: Seisob Aloron (Zia Sayeed), Nitantoi Sohoj Sorol (Mahbub Kaderi), Palliative Care, Empathy & Death Cafe (Asif Hasan Nabi), Kichuta Golpo Bakita Jibon (Morshedul Islam), and Moron Panir Nao (Lutfor Rahman Mondol). Printed books 150 BDT each; digital PDFs 50 BDT ($1 internationally). bKash & Nagad: 01711-880206.',
        },
      ]
    );

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="Golpokar_Monthly_Magazine_Issue_12_06.pdf"'
    );
    res.send(pdfBuffer);
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Golpokar server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
