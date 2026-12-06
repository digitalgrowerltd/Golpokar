import { BookOpen, ChevronDown, ChevronUp, Search, ShoppingBag } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  type BookItem,
  formatBdt,
  type Language,
  toBnDigits,
} from '../data/catalog';

interface MonthlyMagazinesSectionProps {
  lang: Language;
  magazines: BookItem[];
  selectedYear: string;
  onYearChange: (year: string) => void;
  onReadDetails: (magazine: BookItem) => void;
  onAddToCart: (magazine: BookItem, format: 'pdf' | 'print', openDrawer?: boolean) => void;
}

const YEAR_TABS = [
  { id: 'all', labelBn: 'সব সংখ্যা', labelEn: 'All Issues' },
  { id: '2018', labelBn: '২০১৮', labelEn: '2018' },
  { id: '2017', labelBn: '২০১৭', labelEn: '2017' },
  { id: '2016', labelBn: '২০১৬', labelEn: '2016' },
  { id: '2015', labelBn: '২০১৫', labelEn: '2015' },
] as const;

const MAX_FRONT_PAGE_MAGAZINES = 8;

export function MonthlyMagazinesSection({
  lang,
  magazines,
  selectedYear,
  onYearChange,
  onReadDetails,
  onAddToCart,
}: MonthlyMagazinesSectionProps) {
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const isBn = lang === 'bn';

  const filteredMagazines = useMemo(() => {
    const q = query.trim().toLowerCase();
    return magazines.filter((mag) => {
      if (selectedYear !== 'all' && mag.year !== selectedYear) return false;
      if (!q) return true;
      return (
        mag.titleBn.toLowerCase().includes(q) ||
        mag.titleEn.toLowerCase().includes(q) ||
        mag.genreBn.toLowerCase().includes(q) ||
        mag.year.includes(q)
      );
    });
  }, [magazines, selectedYear, query]);

  const isSearching = query.trim().length > 0;
  const visibleMagazines =
    showAll || isSearching
      ? filteredMagazines
      : filteredMagazines.slice(0, MAX_FRONT_PAGE_MAGAZINES);
  const hiddenCount = Math.max(0, filteredMagazines.length - visibleMagazines.length);

  return (
    <section
      id="monthly-magazines"
      className="scroll-mt-20 relative bg-[#fffaf0]/95 backdrop-blur-[2px] border-b-4 border-[#c81922]/75 py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 space-y-6 sm:space-y-8">
        {/* Section Heading Banner: গল্পকার মাসিক পত্রিকাসমূহ */}
        <div className="bg-white border border-amber-300/80 rounded-2xl p-4 sm:p-7 shadow-sm flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-5">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#c81922]">
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isBn
                  ? 'সংগ্রাহক আর্কাইভ · ২০১৫–২০১৮ (প্রতিটি সংখ্যা ৬০ টাকা)'
                  : 'Collector Archive · 2015–2018 (৳60 BDT per issue)'}
              </span>
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 text-balance">
              {isBn ? 'গল্পকার মাসিক পত্রিকাসমূহ' : 'Golpokar Monthly Magazines'}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-zinc-700 leading-relaxed">
              {isBn
                ? 'মাসিক গল্পকার পত্রিকার পূর্ববর্তী ও বিশেষ সংখ্যাসমূহ অর্ডার করুন মাত্র ৬০ টাকায়। বিকাশ ও নগদ: 01711-880206'
                : 'Order archival and special monthly issues of Golpokar Magazine for ৳60 BDT each. bKash & Nagad: 01711-880206'}
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-72">
            <label htmlFor="magazine-search" className="sr-only">
              {isBn ? 'পত্রিকার মাস বা সংখ্যা খুঁজুন' : 'Search magazine month or year'}
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="magazine-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isBn ? 'মাস বা বছর লিখুন (যেমন: ঈদ, ২০১৮)...' : 'Search month or year...'}
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-amber-50/70 border border-amber-300 rounded-lg text-zinc-950 placeholder:text-zinc-500 focus:outline-none focus:border-[#c81922]"
              />
            </div>
          </div>
        </div>

        {/* Year Filter Tabs & Count */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 bg-white border border-amber-300/80 rounded-xl shadow-xs max-w-full"
            role="tablist"
            aria-label={isBn ? 'বছর অনুযায়ী পত্রিকা' : 'Magazines by year'}
          >
            {YEAR_TABS.map((tab) => {
              const tabCount =
                tab.id === 'all'
                  ? magazines.length
                  : magazines.filter((m) => m.year === tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedYear === tab.id}
                  onClick={() => {
                    setShowAll(false);
                    onYearChange(tab.id);
                  }}
                  className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedYear === tab.id
                      ? 'bg-[#c81922] text-white shadow-xs'
                      : 'text-zinc-700 hover:bg-amber-100/80 hover:text-zinc-950'
                  }`}
                >
                  {isBn
                    ? `${tab.labelBn} (${toBnDigits(tabCount)})`
                    : `${tab.labelEn} (${tabCount})`}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-semibold text-zinc-800 bg-white px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg border border-amber-300/70 tabular-nums">
            {hiddenCount > 0
              ? isBn
                ? `${toBnDigits(visibleMagazines.length)} / ${toBnDigits(filteredMagazines.length)} টি সংখ্যা`
                : `Showing ${visibleMagazines.length} of ${filteredMagazines.length}`
              : isBn
                ? `${toBnDigits(filteredMagazines.length)} টি সংখ্যা`
                : `${filteredMagazines.length} issues`}
          </span>
        </div>

        {/* Magazine Grid: 4 products per row on desktop (lg:grid-cols-4), 2 per row on mobile */}
        {filteredMagazines.length === 0 ? (
          <div className="py-12 text-center border border-amber-300 rounded-2xl bg-white">
            <p className="text-base font-medium text-zinc-800">
              {isBn
                ? 'আপনার খোঁজা অনুযায়ী কোনো সংখ্যা পাওয়া যায়নি।'
                : 'No magazine issues matched your filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onYearChange('all');
                setQuery('');
              }}
              className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-[#c81922] rounded-lg cursor-pointer"
            >
              {isBn ? 'সব সংখ্যা দেখুন' : 'Show All Issues'}
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {visibleMagazines.map((mag) => (
                <article
                  key={mag.id}
                  className="bg-white border border-amber-300/80 rounded-xl overflow-hidden flex flex-col shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Portrait Cover */}
                  <button
                    type="button"
                    onClick={() => onReadDetails(mag)}
                    className="relative w-full aspect-[3/4] bg-amber-50 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#c81922]"
                    aria-label={isBn ? `${mag.titleBn} দেখুন` : `View ${mag.titleEn}`}
                  >
                    <img
                      src={mag.image}
                      alt={isBn ? mag.titleBn : mag.titleEn}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </button>

                  {/* Issue Details & Order Now Button */}
                  <div className="p-2.5 sm:p-4 flex flex-col flex-1 justify-between gap-2.5 sm:gap-3">
                    <div>
                      <p className="text-[10px] sm:text-[11px] font-semibold text-[#c81922] truncate">
                        {isBn ? mag.genreBn : mag.genreEn}
                      </p>
                      <button
                        type="button"
                        onClick={() => onReadDetails(mag)}
                        className="mt-1 text-left block w-full cursor-pointer group"
                      >
                        <h3 className="text-xs sm:text-base font-bold text-zinc-950 group-hover:text-[#c81922] transition-colors leading-snug line-clamp-2">
                          {isBn ? mag.titleBn : mag.titleEn}
                        </h3>
                      </button>
                    </div>

                    <div className="pt-2 border-t border-amber-100 flex items-center justify-between gap-1.5">
                      <div className="shrink-0">
                        <span className="block text-[9px] sm:text-[10px] font-medium text-zinc-500">
                          {isBn ? 'মূল্য' : 'Price'}
                        </span>
                        <span className="text-xs sm:text-base font-bold font-mono text-zinc-950 tabular-nums">
                          {formatBdt(mag.printPriceBdt, lang)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onAddToCart(mag, 'print', true)}
                        className="inline-flex items-center gap-1 px-2 sm:px-3 py-1.5 sm:py-2 min-h-[36px] sm:min-h-[38px] text-[10px] sm:text-xs font-semibold text-white bg-[#c81922] hover:bg-[#a61219] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
                        <span>{isBn ? 'অর্ডার নাও' : 'Order Now'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {!isSearching && filteredMagazines.length > MAX_FRONT_PAGE_MAGAZINES && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-[#c81922] bg-white hover:bg-amber-50 border-2 border-[#c81922]/75 shadow-xs transition-colors cursor-pointer"
                >
                  {showAll ? (
                    <>
                      <span>{isBn ? 'সংক্ষিপ্ত করুন (সর্বোচ্চ ৮টি)' : 'Show Fewer (8 max)'}</span>
                      <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>
                        {isBn
                          ? `বাকি ${toBnDigits(hiddenCount)}টি সংখ্যা দেখুন`
                          : `Show ${hiddenCount} More Issues`}
                      </span>
                      <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
