import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { type BookItem, formatBdt, type Language, PUBLISHER_INFO } from '../data/catalog';

export interface CartEntry {
  book: BookItem;
  format: 'pdf' | 'print';
  quantity: number;
}

interface ConfirmedOrderItem {
  bookId: string;
  titleBn: string;
  titleEn: string;
  authorBn: string;
  authorEn: string;
  format: 'pdf' | 'print';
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
  currency: 'BDT' | 'USD';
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
    method: 'bkash' | 'nagad' | 'international_card';
    merchantNumber: string;
    senderNumber: string;
    transactionId: string;
    verificationNote: string;
  };
  items: ConfirmedOrderItem[];
}

interface CartCheckoutDrawerProps {
  open: boolean;
  lang: Language;
  items: CartEntry[];
  onClose: () => void;
  onUpdateQty: (bookId: string, format: 'pdf' | 'print', delta: number) => void;
  onRemoveItem: (bookId: string, format: 'pdf' | 'print') => void;
  onClearCart: () => void;
}

export function CartCheckoutDrawer({
  open,
  lang,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartCheckoutDrawerProps) {
  const isBn = lang === 'bn';

  const [viewMode, setViewMode] = useState<'cart' | 'checkout' | 'confirmed' | 'lookup'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'nagad' | 'international_card'>(
    'bkash'
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [senderNumber, setSenderNumber] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  // Order lookup state
  const [lookupCode, setLookupCode] = useState('');
  const [lookupError, setLookupError] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);

  if (!open) return null;

  const hasPhysicalDelivery = items.some((entry) => entry.format === 'print');
  const totalBdt = items.reduce(
    (sum, item) =>
      sum +
      (item.format === 'pdf' ? item.book.pdfPriceBdt : item.book.printPriceBdt) * item.quantity,
    0
  );
  const totalUsd = items.reduce(
    (sum, item) =>
      sum +
      (item.format === 'pdf'
        ? item.book.pdfPriceUsd
        : Math.max(2, Math.ceil(item.book.printPriceBdt / 100))) *
        item.quantity,
    0
  );

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(PUBLISHER_INFO.phoneRaw);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleSubmitOrder = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currency: paymentMethod === 'international_card' || !isBn ? 'USD' : 'BDT',
          items: items.map((i) => ({
            bookId: i.book.id,
            format: i.format,
            quantity: i.quantity,
          })),
          customer: {
            name: customerName,
            phone: customerPhone,
            email: customerEmail,
            address: customerAddress,
          },
          payment: {
            method: paymentMethod,
            senderNumber: senderNumber || customerPhone,
            transactionId,
          },
        }),
      });

      const data = (await res.json()) as { order?: ConfirmedOrder; error?: string };
      if (!res.ok || !data.order) {
        setErrorMsg(
          data.error ||
            (isBn
              ? 'পেমেন্ট যাচাই সম্পন্ন করা যায়নি। তথ্য পুনরায় পরীক্ষা করুন।'
              : 'Could not verify payment. Please review your details.')
        );
        return;
      }

      setConfirmedOrder(data.order);
      onClearCart();
      setViewMode('confirmed');
    } catch {
      setErrorMsg(
        isBn
          ? 'সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।'
          : 'Network error while verifying payment. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookupOrder = async (e: FormEvent) => {
    e.preventDefault();
    setLookupError('');
    setLookupLoading(true);
    try {
      const code = lookupCode.trim().toUpperCase();
      const res = await fetch(`/api/orders/${encodeURIComponent(code)}`);
      const data = (await res.json()) as { order?: ConfirmedOrder; error?: string };
      if (!res.ok || !data.order) {
        setLookupError(
          isBn
            ? 'এই অর্ডার নম্বরটি খুঁজে পাওয়া যায়নি।'
            : 'Order code not found.'
        );
        return;
      }
      setConfirmedOrder(data.order);
      setViewMode('confirmed');
    } catch {
      setLookupError(
        isBn ? 'অর্ডার যাচাই করতে সমস্যা হয়েছে।' : 'Failed to look up order.'
      );
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55"
      role="dialog"
      aria-modal="true"
      aria-label={isBn ? 'শপিং ব্যাগ ও পেমেন্ট গেটওয়ে' : 'Shopping Bag and Payment Gateway'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full flex flex-col border-l border-zinc-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-zinc-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <ShoppingBag className="w-5 h-5 text-[#b81d24] shrink-0" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-bold text-zinc-950 truncate">
              {viewMode === 'confirmed'
                ? isBn
                  ? 'অর্ডার কনফার্মেশন'
                  : 'Order Confirmed'
                : viewMode === 'checkout'
                  ? isBn
                    ? 'বিকাশ / নগদ পেমেন্ট গেটওয়ে'
                    : 'Automated Payment Gateway'
                  : viewMode === 'lookup'
                    ? isBn
                      ? 'অর্ডার ট্র্যাক ও PDF ডাউনলোড'
                      : 'Order Lookup & Downloads'
                    : isBn
                      ? 'আপনার বইয়ের ব্যাগ'
                      : 'Your Book Bag'}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {viewMode !== 'lookup' && (
              <button
                type="button"
                onClick={() => setViewMode('lookup')}
                className="text-xs font-medium text-zinc-600 hover:text-[#b81d24] px-2 py-1 rounded cursor-pointer whitespace-nowrap"
              >
                {isBn ? 'অর্ডার ট্র্যাক' : 'Track Order'}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={isBn ? 'বন্ধ করুন' : 'Close drawer'}
              className="w-9 h-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-600 hover:text-zinc-950 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 sm:space-y-6">
          {/* VIEW 1: CART ITEMS */}
          {viewMode === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <p className="text-base font-semibold text-zinc-800">
                    {isBn ? 'আপনার ব্যাগে কোনো বই নেই।' : 'Your reading bag is empty.'}
                  </p>
                  <p className="text-sm text-zinc-500 max-w-xs mx-auto">
                    {isBn
                      ? 'যেকোনো বইয়ের PDF (৳৫০ / $1) বা মুদ্রিত সংস্করণ (৳১৫০ থেকে শুরু) বেছে নিন।'
                      : 'Add any Golpokar book as a Digital PDF ($1 / ৳50) or Printed Edition (starting from ৳150).'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((entry) => {
                    const unitBdt =
                      entry.format === 'pdf'
                        ? entry.book.pdfPriceBdt
                        : entry.book.printPriceBdt;
                    const unitUsd =
                      entry.format === 'pdf'
                        ? entry.book.pdfPriceUsd
                        : Math.max(2, Math.ceil(entry.book.printPriceBdt / 100));
                    return (
                      <div
                        key={`${entry.book.id}-${entry.format}`}
                        className="flex gap-3.5 p-3.5 bg-zinc-50 border border-zinc-200 rounded-xl"
                      >
                        <img
                          src={entry.book.image}
                          alt={isBn ? entry.book.titleBn : entry.book.titleEn}
                          referrerPolicy="no-referrer"
                          className="w-16 h-20 object-contain bg-white rounded-md border border-zinc-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-sm font-bold text-zinc-950 line-clamp-1">
                                {isBn ? entry.book.titleBn : entry.book.titleEn}
                              </h3>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(entry.book.id, entry.format)}
                                aria-label={isBn ? 'সরান' : 'Remove'}
                                className="text-zinc-400 hover:text-[#b81d24] cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-xs text-zinc-500 mt-0.5">
                              {entry.format === 'pdf'
                                ? isBn
                                  ? 'ডিজিটাল PDF · ৳৫০ ($1 Int.)'
                                  : 'Digital PDF · $1.00 (৳50 BDT)'
                                : entry.book.isMagazineIssue
                                  ? isBn
                                    ? `মাসিক পত্রিকা · ${formatBdt(entry.book.printPriceBdt, 'bn')}`
                                    : `Monthly Magazine · ৳${entry.book.printPriceBdt} BDT`
                                  : isBn
                                    ? `মুদ্রিত বই · ${formatBdt(entry.book.printPriceBdt, 'bn')}`
                                    : `Printed Book · ৳${entry.book.printPriceBdt} BDT`}
                            </p>
                          </div>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center border border-zinc-200 bg-white rounded-md">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(entry.book.id, entry.format, -1)}
                                aria-label="Decrease quantity"
                                className="w-7 h-7 flex items-center justify-center text-zinc-600 hover:text-zinc-950 cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-mono font-semibold tabular-nums">
                                {entry.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(entry.book.id, entry.format, 1)}
                                aria-label="Increase quantity"
                                className="w-7 h-7 flex items-center justify-center text-zinc-600 hover:text-zinc-950 cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <span className="text-sm font-bold font-mono text-zinc-950 tabular-nums">
                              {isBn
                                ? `৳${unitBdt * entry.quantity}`
                                : entry.format === 'pdf'
                                  ? `$${unitUsd * entry.quantity}.00`
                                  : `৳${unitBdt * entry.quantity}`}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* VIEW 2: AUTOMATED BKASH / NAGAD / INTL CHECKOUT */}
          {viewMode === 'checkout' && (
            <form id="golpokar-checkout-form" onSubmit={handleSubmitOrder} className="space-y-5">
              {/* Payment Gateway Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-zinc-700">
                  {isBn ? 'পেমেন্ট মাধ্যম নির্বাচন করুন' : 'Select Payment Method'}
                </label>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bkash')}
                    className={`py-2.5 px-1.5 sm:px-2 text-[11px] sm:text-xs font-semibold rounded-lg border transition-colors cursor-pointer text-center ${
                      paymentMethod === 'bkash'
                        ? 'border-[#E2136E] bg-[#E2136E]/10 text-[#b90b57]'
                        : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    bKash (বিকাশ)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('nagad')}
                    className={`py-2.5 px-1.5 sm:px-2 text-[11px] sm:text-xs font-semibold rounded-lg border transition-colors cursor-pointer text-center ${
                      paymentMethod === 'nagad'
                        ? 'border-[#F7941D] bg-[#F7941D]/10 text-[#b45309]'
                        : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    Nagad (নগদ)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('international_card')}
                    className={`py-2.5 px-1.5 sm:px-2 text-[11px] sm:text-xs font-semibold rounded-lg border transition-colors cursor-pointer text-center ${
                      paymentMethod === 'international_card'
                        ? 'border-[#b81d24] bg-[#b81d24]/10 text-[#b81d24]'
                        : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    {isBn ? 'আন্তর্জাতিক ($1)' : 'Int’l ($1 PDF)'}
                  </button>
                </div>
              </div>

              {/* Payment Instructions Box */}
              <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-zinc-500">
                      {paymentMethod === 'bkash'
                        ? isBn
                          ? 'বিকাশ সেন্ড মানি / পেমেন্ট নম্বর'
                          : 'bKash Payment / Send Money Number'
                        : paymentMethod === 'nagad'
                          ? isBn
                            ? 'নগদ সেন্ড মানি / পেমেন্ট নম্বর'
                            : 'Nagad Payment / Send Money Number'
                          : isBn
                            ? 'আন্তর্জাতিক PDF গেটওয়ে'
                            : 'International Digital PDF Gateway'}
                    </p>
                    <p className="mt-0.5 text-lg font-bold font-mono text-zinc-950 tabular-nums">
                      {paymentMethod === 'international_card'
                        ? `$${totalUsd}.00 USD`
                        : PUBLISHER_INFO.phone}
                    </p>
                  </div>

                  {paymentMethod !== 'international_card' && (
                    <button
                      type="button"
                      onClick={handleCopyNumber}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-zinc-200 rounded-lg hover:bg-zinc-100 cursor-pointer"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{isBn ? 'কপি হয়েছে' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{isBn ? 'নম্বর কপি' : 'Copy'}</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <p className="text-xs text-zinc-600 leading-relaxed">
                  {paymentMethod === 'international_card'
                    ? isBn
                      ? `আন্তর্জাতিক পাঠকদের জন্য প্রতিটি PDF $1.00। আপনার মোট প্রদেয় $${totalUsd}.00 USD। পেমেন্ট রেফারেন্স বা Auth ID নিচে দিন—সিস্টেম স্বয়ংক্রিয়ভাবে কনফার্ম করে ডাউনলোড লিংক চালু করবে।`
                      : `International PDF rate is $1.00 per book. Total payable: $${totalUsd}.00 USD. Enter your payment authorization reference below for instant automated confirmation.`
                    : isBn
                      ? `আপনার ${paymentMethod === 'bkash' ? 'বিকাশ' : 'নগদ'} অ্যাপ থেকে ${PUBLISHER_INFO.phone} নম্বরে মোট ৳${totalBdt} টাকা পাঠিয়ে নিচে ট্রানজেকশন আইডি (TrxID) দিন। গেটওয়ে স্বয়ংক্রিয়ভাবে অর্ডার কনফার্ম করবে।`
                      : `Send ৳${totalBdt} BDT via ${paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} to ${PUBLISHER_INFO.phone}, then enter your sender number and TrxID below for automated order confirmation.`}
                </p>
              </div>

              {/* Customer & Verification Inputs */}
              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    {isBn ? 'আপনার পূর্ণ নাম *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={isBn ? 'যেমন: তানভীর হাসান' : 'e.g. Tanvir Hasan'}
                    className="w-full px-3.5 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#b81d24]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      {isBn ? 'মোবাইল নম্বর *' : 'Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className="w-full px-3.5 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#b81d24]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      {isBn ? 'ইমেইল (ঐচ্ছিক)' : 'Email (Optional)'}
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="reader@example.com"
                      className="w-full px-3.5 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#b81d24]"
                    />
                  </div>
                </div>

                {hasPhysicalDelivery && (
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      {isBn
                        ? 'বই ডেলিভারির সম্পূর্ণ ঠিকানা *'
                        : 'Print Book Delivery Address *'}
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder={
                        isBn
                          ? 'বাসা, সড়ক, এলাকা ও জেলা লিখুন...'
                          : 'House, Street, Area, City...'
                      }
                      className="w-full px-3.5 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#b81d24]"
                    />
                  </div>
                )}

                {paymentMethod !== 'international_card' && (
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      {isBn
                        ? `যে ${paymentMethod === 'bkash' ? 'বিকাশ' : 'নগদ'} নম্বর থেকে টাকা পাঠিয়েছেন *`
                        : `Sender ${paymentMethod === 'bkash' ? 'bKash' : 'Nagad'} Number *`}
                    </label>
                    <input
                      type="tel"
                      required
                      value={senderNumber}
                      onChange={(e) => setSenderNumber(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full px-3.5 py-2 text-sm font-mono border border-zinc-200 rounded-lg focus:outline-none focus:border-[#b81d24]"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    {paymentMethod === 'international_card'
                      ? isBn
                        ? 'পেমেন্ট রেফারেন্স / Auth ID *'
                        : 'Payment Authorization Reference *'
                      : isBn
                        ? 'ট্রানজেকশন আইডি (TrxID) *'
                        : 'Transaction ID (TrxID) *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder={
                      paymentMethod === 'bkash'
                        ? 'e.g. BKS9X4M2P1'
                        : paymentMethod === 'nagad'
                          ? 'e.g. NGD884210A'
                          : 'e.g. INTL492018'
                    }
                    className="w-full px-3.5 py-2 text-sm font-mono uppercase border border-zinc-200 rounded-lg focus:outline-none focus:border-[#b81d24]"
                  />
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 text-xs font-medium text-[#b81d24] bg-red-50 border border-red-200 rounded-lg"
                >
                  {errorMsg}
                </div>
              )}
            </form>
          )}

          {/* VIEW 3: AUTOMATED ORDER CONFIRMATION RECEIPT + PDF DOWNLOADS */}
          {viewMode === 'confirmed' && confirmedOrder && (
            <div className="space-y-5">
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-emerald-950">
                    {isBn
                      ? 'অর্ডার স্বয়ংক্রিয়ভাবে কনফার্ম হয়েছে!'
                      : 'Order Automatically Confirmed'}
                  </p>
                  <p className="mt-0.5 text-xs text-emerald-800">
                    {confirmedOrder.payment.verificationNote}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-500">
                    {isBn ? 'অর্ডার নম্বর' : 'Order Code'}
                  </span>
                  <span className="font-mono font-bold text-zinc-950">
                    {confirmedOrder.orderCode}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">
                    {isBn ? 'ট্রানজেকশন আইডি' : 'Verified TrxID'}
                  </span>
                  <span className="font-mono font-semibold text-zinc-900">
                    {confirmedOrder.payment.transactionId}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">
                    {isBn ? 'মোট পরিশোধ' : 'Total Paid'}
                  </span>
                  <span className="font-mono font-bold text-zinc-950 tabular-nums">
                    {confirmedOrder.payment.method === 'international_card'
                      ? `$${confirmedOrder.totalUsd}.00 USD`
                      : `৳${confirmedOrder.totalBdt} BDT`}
                  </span>
                </div>
                {confirmedOrder.hasPhysicalDelivery && (
                  <div className="pt-2 border-t border-zinc-200">
                    <span className="text-zinc-500 block">
                      {isBn ? 'ডেলিভারি ঠিকানা:' : 'Shipping To:'}
                    </span>
                    <span className="text-zinc-800 font-medium">
                      {confirmedOrder.customer.name} · {confirmedOrder.customer.phone} ·{' '}
                      {confirmedOrder.customer.address}
                    </span>
                  </div>
                )}
              </div>

              {/* Itemized List & Instant PDF Downloads */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-zinc-950">
                  {isBn
                    ? 'অর্ডারকৃত বই ও PDF ডাউনলোড'
                    : 'Ordered Books & Instant PDF Downloads'}
                </h3>

                {confirmedOrder.items.map((item) => (
                  <div
                    key={`${item.bookId}-${item.format}`}
                    className="p-3.5 border border-zinc-200 rounded-xl flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-zinc-950 truncate">
                        {isBn ? item.titleBn : item.titleEn}
                      </p>
                      <p className="text-xs text-zinc-500">
                        {item.format === 'pdf'
                          ? isBn
                            ? 'ডিজিটাল PDF সংস্করণ'
                            : 'Digital PDF Edition'
                          : isBn
                            ? `মুদ্রিত বই × ${item.quantity} (ডেলিভারি প্রক্রিয়াধীন)`
                            : `Printed Book × ${item.quantity} (Preparing dispatch)`}
                      </p>
                    </div>

                    {item.format === 'pdf' && item.downloadToken ? (
                      <a
                        href={`/api/books/${encodeURIComponent(item.bookId)}/pdf?token=${encodeURIComponent(item.downloadToken)}`}
                        download
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#b81d24] hover:bg-[#96161c] rounded-lg whitespace-nowrap shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isBn ? 'PDF ডাউনলোড' : 'Download PDF'}</span>
                      </a>
                    ) : (
                      <span className="text-xs font-mono font-semibold text-zinc-700 tabular-nums shrink-0">
                        ৳{item.lineTotalBdt}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 4: ORDER LOOKUP */}
          {viewMode === 'lookup' && (
            <form onSubmit={handleLookupOrder} className="space-y-4">
              <p className="text-sm text-zinc-600">
                {isBn
                  ? 'আপনার কনফার্মড অর্ডার কোড (যেমন GLP-2027-4821) লিখে অর্ডারের অবস্থা ও PDF ডাউনলোড লিংক দেখুন।'
                  : 'Enter your confirmed order code (e.g. GLP-2027-4821) to view status and download links.'}
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={lookupCode}
                  onChange={(e) => setLookupCode(e.target.value)}
                  placeholder="GLP-2027-XXXX"
                  className="flex-1 px-3.5 py-2 text-sm font-mono uppercase border border-zinc-200 rounded-lg focus:outline-none focus:border-[#b81d24]"
                />
                <button
                  type="submit"
                  disabled={lookupLoading}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#b81d24] rounded-lg cursor-pointer disabled:opacity-60"
                >
                  <Search className="w-4 h-4" />
                  <span>{isBn ? 'খুঁজুন' : 'Lookup'}</span>
                </button>
              </div>
              {lookupError && (
                <p className="text-xs text-[#b81d24] font-medium">{lookupError}</p>
              )}
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 sm:p-6 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-zinc-200 bg-zinc-50">
          {viewMode === 'cart' && items.length > 0 && (
            <div className="space-y-4">
              <div className="space-y-1 text-sm tabular-nums">
                <div className="flex justify-between font-bold text-zinc-950 text-base">
                  <span>{isBn ? 'সর্বমোট মূল্য' : 'Order Total'}</span>
                  <span className="font-mono">
                    {isBn ? `৳${totalBdt} টাকা` : `৳${totalBdt} BDT ($${totalUsd}.00 USD)`}
                  </span>
                </div>
                <p className="text-xs text-zinc-500">
                  {isBn
                    ? `বিকাশ ও নগদ পেমেন্ট: ${PUBLISHER_INFO.phone}`
                    : `Instant automated confirmation via bKash / Nagad (${PUBLISHER_INFO.phone})`}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setViewMode('checkout')}
                className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#b81d24] hover:bg-[#96161c] rounded-lg transition-colors cursor-pointer"
              >
                {isBn
                  ? 'পেমেন্ট গেটওয়েতে যান (বিকাশ / নগদ)'
                  : 'Proceed to Payment Gateway'}
              </button>
            </div>
          )}

          {viewMode === 'checkout' && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setViewMode('cart')}
                className="px-4 py-3 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-100 rounded-lg cursor-pointer"
              >
                {isBn ? 'পেছনে যান' : 'Back'}
              </button>
              <button
                type="submit"
                form="golpokar-checkout-form"
                disabled={submitting}
                className="flex-1 py-3 px-5 text-sm font-semibold text-white bg-[#b81d24] hover:bg-[#96161c] rounded-lg transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting
                  ? isBn
                    ? 'পেমেন্ট যাচাই হচ্ছে...'
                    : 'Verifying Payment...'
                  : isBn
                    ? `পেমেন্ট যাচাই ও কনফার্ম করুন (৳${totalBdt})`
                    : 'Verify Payment & Confirm Order'}
              </button>
            </div>
          )}

          {(viewMode === 'confirmed' || viewMode === 'lookup') && (
            <button
              type="button"
              onClick={() => {
                setViewMode('cart');
                if (viewMode === 'confirmed') onClose();
              }}
              className="w-full py-2.5 px-4 text-sm font-semibold text-zinc-900 bg-white border border-zinc-200 hover:bg-zinc-100 rounded-lg cursor-pointer"
            >
              {viewMode === 'confirmed'
                ? isBn
                  ? 'বইয়ের দোকানে ফিরে যান'
                  : 'Continue Browsing Books'
                : isBn
                  ? 'ব্যাগে ফিরে যান'
                  : 'Back to Bag'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
