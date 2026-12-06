import { ArrowUpRight, BookOpen, ShoppingBag } from 'lucide-react';
import { type BookItem, formatBdt, type Language } from '../data/catalog';

interface BoimelaShowcaseProps {
  lang: Language;
  books: BookItem[];
  onReadDetails: (book: BookItem) => void;
  onBuyNow: (book: BookItem, format: 'pdf' | 'print') => void;
}

export function BoimelaShowcase({
  lang,
  books,
  onReadDetails,
  onBuyNow,
}: BoimelaShowcaseProps) {
  const isBn = lang === 'bn';

  return (
    <section
      id="boimela-2027"
      className="scroll-mt-20 relative bg-gradient-to-br from-[#0d4652]/95 via-[#135c69]/95 to-[#09323c]/95 text-white border-b-4 border-amber-400/70 py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/20">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-amber-300 tracking-wide">
              {isBn
                ? 'অমর একুশে বইমেলা ২০২৭ · গল্পকার ১২তম বর্ষ'
                : 'Ekushey Boimela 2027 · Golpokar Year 12'}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-bold text-white text-balance">
              {isBn
                ? 'এবারের বইমেলা ২০২৭-এর গল্পকারের বইসমূহ'
                : 'Golpokar Books for Boimela 2027'}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-teal-100/90">
              {isBn
                ? 'এবারের বইমেলার ৫টি নতুন প্রকাশনা বড় প্রচ্ছদসহ নিচে দেওয়া হলো। প্রতিটি বইয়ের বিস্তারিত পড়তে বা সরাসরি কিনতে নিচের লিংকে ক্লিক করুন।'
                : 'Explore all five featured releases for Boimela 2027 in large editorial cards with direct links to read details or order print and PDF editions.'}
            </p>
          </div>

          <a
            href="#bookstore"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-300 text-zinc-950 text-sm font-semibold hover:bg-amber-200 transition-colors whitespace-nowrap shrink-0"
          >
            <span>{isBn ? 'সম্পূর্ণ বইয়ের তালিকা দেখুন' : 'View Full Storefront'}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Large Showcase Grid for Images 1, 2, 3, 4, 5 */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {books.map((book, idx) => (
            <article
              key={book.id}
              className="bg-[#fffdf8] text-zinc-950 border-2 border-amber-300/60 rounded-2xl overflow-hidden flex flex-col shadow-xl transition-transform duration-200 hover:-translate-y-1"
            >
              {/* Large Uncropped Poster / Cover Frame */}
              <button
                type="button"
                onClick={() => onReadDetails(book)}
                className="relative w-full aspect-[4/5] bg-teal-950/10 overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#c81922]"
                aria-label={isBn ? `${book.titleBn} বিস্তারিত দেখুন` : `View ${book.titleEn}`}
              >
                <img
                  src={book.image}
                  alt={isBn ? `${book.titleBn} — ${book.authorBn}` : `${book.titleEn} by ${book.authorEn}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </button>

              {/* Editorial Card Details */}
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-600">
                    <span className="font-mono tabular-nums text-[#0d4652] font-bold">
                      0{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#c81922]">
                      {isBn ? book.genreBn : book.genreEn}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{isBn ? book.authorBn : book.authorEn}</span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-zinc-950 leading-snug">
                    {isBn ? book.titleBn : book.titleEn}
                  </h3>

                  <p className="mt-2 text-sm text-zinc-600 line-clamp-2 leading-relaxed">
                    {isBn ? book.descriptionBn : book.descriptionEn}
                  </p>
                </div>

                <div className="pt-4 border-t border-amber-200/80 space-y-3">
                  {/* Transparent Pricing Line */}
                  <div className="flex items-center justify-between text-xs sm:text-sm tabular-nums">
                    <span className="text-zinc-700">
                      {isBn ? 'মুদ্রিত বই: ' : 'Print Book: '}
                      <strong className="text-zinc-950 font-bold">
                        {formatBdt(book.printPriceBdt, lang)}
                      </strong>
                    </span>
                    <span className="text-zinc-700">
                      {isBn ? 'PDF: ' : 'PDF: '}
                      <strong className="text-[#c81922] font-bold">
                        {isBn ? '৳৫০ / $1' : '$1.00 / ৳50'}
                      </strong>
                    </span>
                  </div>

                  {/* Direct Read Details & Buy Links */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onReadDetails(book)}
                      className="inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2.5 min-h-[42px] text-[11px] sm:text-sm font-semibold text-[#0d4652] bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                      <span>{isBn ? 'বিস্তারিত পড়ুন' : 'Read Details'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onBuyNow(book, 'print')}
                      className="inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2.5 min-h-[42px] text-[11px] sm:text-sm font-semibold text-white bg-[#c81922] hover:bg-[#a61219] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                      <span>{isBn ? 'এখনই কিনুন' : 'Buy Book'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
