import { Search, ShoppingBag, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  AUTHORS_DIRECTORY,
  BOOK_CATEGORIES,
  type BookCategory,
  type BookItem,
  formatBdt,
  type Language,
  toBnDigits,
} from '../data/catalog';

interface BookstoreSectionProps {
  lang: Language;
  books: BookItem[];
  category: BookCategory;
  onCategoryChange: (cat: BookCategory) => void;
  selectedAuthorId: string | null;
  onClearAuthor: () => void;
  onReadDetails: (book: BookItem) => void;
  onAddToCart: (book: BookItem, format: 'pdf' | 'print', openDrawer?: boolean) => void;
}

function BookProductCard({
  book,
  lang,
  onReadDetails,
  onAddToCart,
}: {
  book: BookItem;
  lang: Language;
  onReadDetails: (book: BookItem) => void;
  onAddToCart: (book: BookItem, format: 'pdf' | 'print', openDrawer?: boolean) => void;
}) {
  const [selectedFormat, setSelectedFormat] = useState<'print' | 'pdf'>('print');
  const isBn = lang === 'bn';

  const printLabel = formatBdt(book.printPriceBdt, lang);
  const activePrice =
    selectedFormat === 'print'
      ? printLabel
      : isBn
        ? formatBdt(book.pdfPriceBdt, 'bn')
        : `$${book.pdfPriceUsd.toFixed(2)}`;

  return (
    <article className="bg-white border border-amber-300/75 rounded-xl overflow-hidden flex flex-col shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
      {/* Compact Product Cover */}
      <button
        type="button"
        onClick={() => onReadDetails(book)}
        className={`relative w-full aspect-[3/4] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#c81922] ${
          book.isPosterImage ? 'bg-amber-50' : 'bg-gradient-to-b from-amber-50/70 to-zinc-100/70 p-2'
        }`}
        aria-label={isBn ? `${book.titleBn} দেখুন` : `View ${book.titleEn}`}
      >
        <img
          src={book.image}
          alt={isBn ? book.titleBn : book.titleEn}
          referrerPolicy="no-referrer"
          className={`w-full h-full ${
            book.isPosterImage ? 'object-cover object-top' : 'object-contain drop-shadow-sm'
          }`}
        />
      </button>

      {/* Compact Card Details */}
      <div className="p-2.5 sm:p-4 flex flex-col flex-1 justify-between gap-2.5 sm:gap-3">
        <div>
          <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-zinc-600">
            <span className="text-[#c81922] font-bold shrink-0">
              {isBn ? toBnDigits(book.year) : book.year === 'প্রকাশিত' ? 'Published' : book.year}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{isBn ? book.genreBn : book.genreEn}</span>
          </div>

          <button
            type="button"
            onClick={() => onReadDetails(book)}
            className="mt-1 text-left block w-full cursor-pointer group"
          >
            <h3 className="text-xs sm:text-base font-bold text-zinc-950 group-hover:text-[#c81922] transition-colors leading-snug line-clamp-2">
              {isBn ? book.titleBn : book.titleEn}
            </h3>
          </button>

          <p className="mt-0.5 text-[11px] sm:text-xs text-zinc-600 truncate">
            {isBn ? book.authorBn : book.authorEn}
          </p>

          {(book.commissionNoteBn || book.commissionNoteEn) && (
            <p className="mt-1 text-[10px] sm:text-[11px] font-medium text-[#0d4652] truncate">
              {isBn ? book.commissionNoteBn : book.commissionNoteEn}
            </p>
          )}
        </div>

        <div className="space-y-2 pt-2 border-t border-amber-100">
          {/* Format Toggle: Print (dynamic price, 150 BDT default) vs PDF (50 BDT / $1 USD) */}
          <div
            className="grid grid-cols-2 gap-1 p-0.5 bg-amber-50 border border-amber-200/80 rounded-lg"
            role="group"
            aria-label={isBn ? 'সংস্করণ নির্বাচন' : 'Select edition format'}
          >
            <button
              type="button"
              onClick={() => setSelectedFormat('print')}
              className={`py-1.5 px-1 text-[10px] sm:text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap truncate cursor-pointer ${
                selectedFormat === 'print'
                  ? 'bg-[#0d4652] text-white shadow-xs'
                  : 'text-zinc-700 hover:text-zinc-950'
              }`}
            >
              {isBn ? `বই ${printLabel}` : `Print ${printLabel}`}
            </button>
            <button
              type="button"
              onClick={() => setSelectedFormat('pdf')}
              className={`py-1.5 px-1 text-[10px] sm:text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap truncate cursor-pointer ${
                selectedFormat === 'pdf'
                  ? 'bg-[#c81922] text-white shadow-xs'
                  : 'text-zinc-700 hover:text-zinc-950'
              }`}
            >
              {isBn ? 'PDF ৳৫০' : 'PDF $1'}
            </button>
          </div>

          {/* Price & Order Now Button */}
          <div className="flex items-center justify-between gap-1">
            <span className="text-xs sm:text-base font-bold font-mono text-zinc-950 tabular-nums shrink-0">
              {activePrice}
            </span>

            <button
              type="button"
              onClick={() => onAddToCart(book, selectedFormat, true)}
              className="inline-flex items-center gap-1 px-2 sm:px-3 py-1.5 sm:py-2 min-h-[36px] sm:min-h-[38px] text-[10px] sm:text-xs font-semibold text-white bg-[#c81922] hover:bg-[#a61219] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
              <span>{isBn ? 'অর্ডার নাও' : 'Order Now'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function BookstoreSection({
  lang,
  books,
  category,
  onCategoryChange,
  selectedAuthorId,
  onClearAuthor,
  onReadDetails,
  onAddToCart,
}: BookstoreSectionProps) {
  const [query, setQuery] = useState('');
  const isBn = lang === 'bn';

  const activeAuthor = useMemo(
    () => AUTHORS_DIRECTORY.find((a) => a.id === selectedAuthorId) || null,
    [selectedAuthorId]
  );

  const categories: Array<{ id: BookCategory; labelBn: string; labelEn: string }> = [
    { id: 'all', labelBn: 'সব বই', labelEn: 'All Books' },
    ...BOOK_CATEGORIES,
  ];

  const orderableBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((b) => {
      if (b.isSpotlight) return false;
      if (selectedAuthorId && !b.authorIds?.includes(selectedAuthorId)) return false;
      if (category !== 'all' && b.category !== category) return false;
      if (!q) return true;
      return (
        b.titleBn.toLowerCase().includes(q) ||
        b.titleEn.toLowerCase().includes(q) ||
        b.authorBn.toLowerCase().includes(q) ||
        b.authorEn.toLowerCase().includes(q)
      );
    });
  }, [books, category, selectedAuthorId, query]);

  return (
    <section
      id="bookstore"
      className="scroll-mt-20 relative bg-[#fdf5e6]/90 backdrop-blur-[2px] border-b-4 border-[#c81922]/75 py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 space-y-6 sm:space-y-8">
        {/* Section Heading Bar: গল্পকার প্রকাশিত বই */}
        <div className="bg-white/95 border border-amber-300/80 rounded-2xl p-4 sm:p-7 shadow-sm flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-5">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#c81922] tracking-wide">
              {isBn
                ? 'গল্পকার অনলাইন বুকস্টোর · মুদ্রিত বই ও ই-বুক'
                : 'Golpokar E-Commerce Bookstore'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 text-balance">
              {isBn ? 'গল্পকার প্রকাশিত বই' : 'Books Published by Golpokar'}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-zinc-700 leading-relaxed">
              {isBn
                ? 'প্রতিটি বইয়ের মুদ্রিত মূল্য পাশে দেওয়া আছে (অন্যান্য প্রকাশনা ১৫০ টাকা) · ডিজিটাল PDF ৫০ টাকা ($1)। বিকাশ ও নগদ: 01711-880206'
                : 'Printed editions priced individually (default ৳150 BDT) · Digital PDF $1.00 / ৳50 BDT. bKash & Nagad: 01711-880206'}
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-72">
            <label htmlFor="book-search" className="sr-only">
              {isBn ? 'বই বা লেখক খুঁজুন' : 'Search books or authors'}
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="book-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isBn ? 'বই বা লেখকের নাম লিখুন...' : 'Search title or author...'}
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-amber-50/70 border border-amber-300 rounded-lg text-zinc-950 placeholder:text-zinc-500 focus:outline-none focus:border-[#c81922]"
              />
            </div>
          </div>
        </div>

        {/* Active Author Filter Strip when chosen from লেখক সমূহ menu */}
        {activeAuthor && (
          <div className="bg-[#0d4652] text-white px-4 sm:px-5 py-3 rounded-xl flex flex-wrap items-center justify-between gap-2.5 shadow-sm">
            <div className="text-xs sm:text-sm">
              <span className="text-amber-300 font-semibold">
                {isBn ? 'নির্বাচিত লেখক / অনুবাদক: ' : 'Selected Author / Translator: '}
              </span>
              <span className="font-bold">
                {isBn ? activeAuthor.nameBn : activeAuthor.nameEn}
              </span>
              <span className="ml-2 text-xs text-teal-100">
                ({isBn ? activeAuthor.roleBn : activeAuthor.roleEn})
              </span>
            </div>

            <button
              type="button"
              onClick={onClearAuthor}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-amber-300 text-zinc-950 hover:bg-amber-200 rounded-lg cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isBn ? 'সব লেখক দেখুন' : 'Show All Authors'}</span>
            </button>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 bg-white/95 border border-amber-300/80 rounded-xl shadow-xs max-w-full"
            role="tablist"
            aria-label={isBn ? 'বইয়ের বিভাগ' : 'Book categories'}
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={category === cat.id}
                onClick={() => {
                  onClearAuthor();
                  onCategoryChange(cat.id);
                }}
                className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat.id
                    ? 'bg-[#c81922] text-white shadow-xs'
                    : 'text-zinc-700 hover:bg-amber-100/80 hover:text-zinc-950'
                }`}
              >
                {isBn ? cat.labelBn : cat.labelEn}
              </button>
            ))}
          </div>

          <span className="text-xs font-semibold text-zinc-800 bg-white/85 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg border border-amber-300/70 tabular-nums">
            {isBn ? `${toBnDigits(orderableBooks.length)} টি বই` : `${orderableBooks.length} books`}
          </span>
        </div>

        {/* Empty State */}
        {orderableBooks.length === 0 ? (
          <div className="py-12 text-center border border-amber-300 rounded-2xl bg-white/95">
            <p className="text-base font-medium text-zinc-800">
              {isBn
                ? 'আপনার খোঁজা অনুযায়ী কোনো বই পাওয়া যায়নি।'
                : 'No books matched your filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onClearAuthor();
                onCategoryChange('all');
                setQuery('');
              }}
              className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-[#c81922] rounded-lg cursor-pointer"
            >
              {isBn ? 'সব বই দেখুন' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          /* 2 columns per row on mobile, 4 columns per row on desktop */
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {orderableBooks.map((book) => (
              <BookProductCard
                key={book.id}
                book={book}
                lang={lang}
                onReadDetails={onReadDetails}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
