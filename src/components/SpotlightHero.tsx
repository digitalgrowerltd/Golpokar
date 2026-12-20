import { Clock } from 'lucide-react';
import { type BookItem, type Language, PUBLISHER_INFO } from '../data/catalog';

interface SpotlightHeroProps {
  lang: Language;
  spotlightBook: BookItem;
  onAddToCart: (book: BookItem, format: 'pdf' | 'print') => void;
}

const SPOTLIGHT_EXCERPTS: { bn: string; en: string }[] = [
  {
    bn: 'সোফায় খবরের কাগজ রেখে উঠে দাঁড়ালেন শৈবাল চৌধুরী। পায়চারী করলেন। দু’তিন বার। তারপর ইরফান আলী খান সাহেবের মুখের কাছে এসে জিজ্ঞেস করলেন শ্রেয়াকে চেনেন?',
    en: 'Shaibal Chowdhury placed the newspaper on the sofa and stood up. He paced two or three times, then came close to Irfan Ali Khan and asked, “Do you know Shreya?”',
  },
  {
    bn: 'কাল মধ্যরাত নাগাদ ও আত্মহত্যা করেছে। আর আত্মহত্যার আগে একটা সুইসাইড নোট লিখে গেছে। সুইসাইড নোটে আপনার এবং আমার দু’জনের নামই লিখা আছে। আর সে জন্যেই আমি আপনার কাছে ছুটে এসেছি।',
    en: 'She took her own life around midnight last night, leaving behind a suicide note. Both your name and mine are written in that note. That is why I rushed straight to you.',
  },
  {
    bn: 'পুলিশে ফোন করবেন কি করবেন না ভাবছেন ইরফান আলী। শৈবাল চৌধুরী কী আমাকে ব্ল্যাক মেইল করছে? লোকটির নাম কি আসলেই শৈবাল চৌধুরী? নাকি অন্য কিছু। আর কেনইবা সে আমাকে ব্ল্যাকমেইল করতে যাবে। কাজের বুয়া রতনের মাকে চেনে। তাহলে কী রতনের মা...।',
    en: 'Irfan Ali wonders whether to call the police. Is Shaibal Chowdhury trying to blackmail him? Is that even his real name? And why would he? He knows Ratan’s mother, the housemaid—could Ratan’s mother be involved...?',
  },
  {
    bn: 'ভাবছি একটি মেয়ে কতো সহজেই তার অতীত লুকিয়ে রেখে পূত-পবিত্র হয়ে অন্য একজন পুরুষের সাথে সম্পর্ক গড়ে তুলতে পারে। কী অদ্ভুত! তাই না?',
    en: 'I wonder how easily a young woman can hide her past and begin a new relationship with another man as if untouched. How strange—isn’t it?',
  },
  {
    bn: 'মানুষ এতোটাই আত্মকেন্দ্রিক এবং যান্ত্রিক হয়ে পড়েছে যে তাদের নিজেদের জীবনযুদ্ধ, আরও একটু ভালো থাকার প্রতিযোগিতা ছাড়া প্রতিবেশী নিয়ে ভাববার সময় নেই। একটা বিল্ডিং এ পঞ্চাশ থেকে একশ’টা ফ্ল্যাট থাকছে। প্রতি ফ্ল্যাটে গড়ে চারজন থাকলেও পঞ্চাশটি ফ্ল্যাটে দুইশ জন মানুষ থাকে। এক ছাদের নীচে থেকেও সবাই যেন পর। বিল্ডিং এর এক কোনার ফ্ল্যাটে নতুন শিশু জন্ম নিয়েছে তো অন্য কোনার ফ্ল্যাটের বুড়ো শিশু মৃত্যুবরণ করছে। নতুন শিশু জন্মের সংবাদটি ঘটা করে না জানালেও বুড়োশিশুর মৃত্যুর খবরটি মসজিদের মাইকেই জানিয়ে দেয়।',
    en: 'People have grown so self-centered and mechanical that, caught in their own struggles to get ahead, they have no time to think about their neighbors. A single building holds fifty to a hundred flats—two hundred souls under one roof, yet strangers to each other. A child is born in one corner while an elder passes away in another; the birth goes unannounced, yet the death is broadcast from the mosque loudspeaker.',
  },
];

export function SpotlightHero({
  lang,
  spotlightBook: _spotlightBook,
  onAddToCart: _onAddToCart,
}: SpotlightHeroProps) {
  const isBn = lang === 'bn';

  return (
    <section
      id="spotlight"
      className="relative overflow-hidden border-b-4 border-amber-400/75 text-white bg-zinc-950"
    >
      {/* Background: User's 2nd Image (HER / STOP THINKING pen-and-ink notebook sketch) */}
      <div
        className="absolute inset-0 bg-cover bg-center pointer-events-none"
        style={{
          backgroundImage: `url('${PUBLISHER_INFO.spotlightBgImage}')`,
        }}
        aria-hidden="true"
      />
      {/* Measured contrast scrim keeping the expressive ink sketch clearly visible behind crisp typography */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-black/72 via-[#18070a]/62 to-black/74 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-7 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Column: Title + Book Excerpts + Single Coming Soon E-Commerce Button */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5 sm:gap-6 py-1 sm:py-2">
            <div className="space-y-4 sm:space-y-5">
              <div className="space-y-2 sm:space-y-2.5">
                <p className="text-xs sm:text-sm font-semibold text-amber-300 tracking-wide drop-shadow-xs">
                  {isBn
                    ? 'গল্পকার প্রকাশনা · ১২তম বর্ষের বিশেষ নিবেদন'
                    : 'Golpokar Publications · Year 12 Featured Edition'}
                </p>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.18] text-balance drop-shadow-md">
                  {isBn ? 'মেয়েটির কোন দোষ ছিল না' : 'Meyetir Kono Dosh Chilo Na'}
                </h1>

                {!isBn && (
                  <p className="text-base sm:text-lg font-medium text-amber-200 drop-shadow-xs">
                    The Girl Was Blameless
                  </p>
                )}
              </div>

              {/* Plain paragraphs directly beneath the title */}
              <div className="space-y-3 pt-1">
                {SPOTLIGHT_EXCERPTS.map((excerpt, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-[15px] leading-relaxed text-zinc-100 drop-shadow-xs"
                  >
                    {isBn ? excerpt.bn : excerpt.en}
                  </p>
                ))}
              </div>
            </div>

            {/* Single Upcoming E-Commerce Button (Not Orderable Yet) */}
            <div className="pt-0.5">
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-amber-100 bg-black/60 border border-amber-300/50 rounded-xl cursor-not-allowed opacity-90 shadow-md"
              >
                <Clock className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                <span>
                  {isBn
                    ? 'অর্ডার করুন · শীঘ্রই আসছে'
                    : 'Order Now · Coming Soon'}
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Official Cover Image for মেয়েটির কোন দোষ ছিল না */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px] sm:max-w-[410px] aspect-[463/530] rounded-2xl overflow-hidden border-2 border-amber-300/70 shadow-2xl bg-black">
              <img
                src="/assets/aistudio/______________0f8b601f.jpg"
                alt={
                  isBn
                    ? 'মুহাম্মদ মহিউদ্দিন — মেয়েটির কোনো দোষ ছিল না'
                    : 'Muhammad Mohiuddin — Meyetir Kono Dosh Chilo Na'
                }
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
