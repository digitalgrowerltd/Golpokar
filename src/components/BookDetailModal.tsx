import { BookOpen, Download, ShoppingBag, X } from 'lucide-react';
import { type BookItem, formatBdt, type Language, toBnDigits } from '../data/catalog';

interface BookDetailModalProps {
  book: BookItem | null;
  lang: Language;
  onClose: () => void;
  onAddToCart: (book: BookItem, format: 'pdf' | 'print', openDrawer?: boolean) => void;
}

export function BookDetailModal({
  book,
  lang,
  onClose,
  onAddToCart,
}: BookDetailModalProps) {
  if (!book) return null;
  const isBn = lang === 'bn';

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-black/60 p-2.5 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-xl border border-zinc-200 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={isBn ? 'বন্ধ করুন' : 'Close details'}
          className="sticky sm:absolute top-3 right-3 sm:top-4 sm:right-4 float-right m-2 sm:m-0 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 border border-zinc-200 shadow-sm flex items-center justify-center text-zinc-700 hover:text-zinc-950 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Cover / Poster */}
          <div className="md:col-span-5 bg-zinc-100 border-b md:border-b-0 md:border-r border-zinc-200 flex items-center justify-center p-4">
            <img
              src={book.image}
              alt={isBn ? book.titleBn : book.titleEn}
              referrerPolicy="no-referrer"
              className="w-full max-h-[300px] sm:max-h-[480px] rounded-lg object-contain"
            />
          </div>

          {/* Right Contiguous Purchase & Excerpt Module */}
          <div className="md:col-span-7 p-4 sm:p-8 flex flex-col justify-between space-y-5 sm:space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                <span className="font-semibold text-[#b81d24]">
                  {isBn ? book.genreBn : book.genreEn}
                </span>
                <span aria-hidden="true">·</span>
                <span>{isBn ? toBnDigits(book.year) : book.year === 'প্রকাশিত' ? 'Published' : book.year}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {isBn ? `${toBnDigits(book.pages)} পৃষ্ঠা` : `${book.pages} pages`}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">ISBN {book.isbn}</span>
              </div>

              <h2
                id="book-modal-title"
                className="text-2xl sm:text-3xl font-bold text-zinc-950 leading-tight"
              >
                {isBn ? book.titleBn : book.titleEn}
              </h2>

              <p className="text-sm font-medium text-zinc-700">
                {book.isMagazineIssue
                  ? isBn
                    ? `প্রকাশনা: ${book.authorBn}`
                    : `Publication: ${book.authorEn}`
                  : isBn
                    ? `লেখক / অনুবাদক: ${book.authorBn}`
                    : `Author / Translator: ${book.authorEn}`}
              </p>

              {(book.commissionNoteBn || book.commissionNoteEn) && (
                <p className="text-xs font-semibold text-[#0d4652]">
                  {isBn ? book.commissionNoteBn : book.commissionNoteEn}
                </p>
              )}

              {!book.isSpotlight && (
                <>
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                    {isBn ? book.descriptionBn : book.descriptionEn}
                  </p>

                  <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-lg space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-700">
                      <BookOpen className="w-3.5 h-3.5 text-[#b81d24]" aria-hidden="true" />
                      <span>{isBn ? 'বই থেকে কিছু অংশ' : 'Sample Reading Excerpt'}</span>
                    </div>
                    <p className="text-sm italic text-zinc-700 leading-relaxed">
                      {isBn ? book.excerptBn : book.excerptEn}
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Format Options & Immediate Checkout */}
            <div className="pt-4 border-t border-zinc-200 space-y-3">
              {book.isSpotlight ? (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="w-full py-3 px-4 rounded-lg bg-zinc-100 border border-zinc-300 text-zinc-600 text-sm font-semibold cursor-not-allowed"
                >
                  {isBn ? 'অর্ডার করুন · শীঘ্রই আসছে' : 'Order Now · Coming Soon'}
                </button>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(book, 'pdf', true);
                      onClose();
                    }}
                    className="flex flex-col items-start p-3.5 rounded-lg border border-zinc-200 hover:border-[#b81d24] bg-white text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b81d24]">
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        {isBn ? 'ডিজিটাল PDF' : 'Instant PDF'}
                      </span>
                      <span className="font-mono font-bold text-zinc-950 tabular-nums">
                        {isBn ? '৳৫০' : '$1.00'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-zinc-500">
                      {isBn
                        ? 'পেমেন্টের সাথে সাথে ডাউনলোড (International $1)'
                        : 'Instant download · ৳50 in Bangladesh'}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(book, 'print', true);
                      onClose();
                    }}
                    className="flex flex-col items-start p-3.5 rounded-lg bg-[#b81d24] hover:bg-[#96161c] text-white text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                        <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                        {book.isMagazineIssue
                          ? isBn
                            ? 'মুদ্রিত পত্রিকা কিনুন'
                            : 'Order Print Issue'
                          : isBn
                            ? 'মুদ্রিত বই কিনুন'
                            : 'Order Print Book'}
                      </span>
                      <span className="font-mono font-bold tabular-nums">
                        {formatBdt(book.printPriceBdt, lang)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/85">
                      {isBn
                        ? 'হোম ডেলিভারি ও বিকাশ/নগদ পেমেন্ট'
                        : 'Printed edition · bKash / Nagad 01711-880206'}
                    </p>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
