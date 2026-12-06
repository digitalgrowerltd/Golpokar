import { BookOpen, Globe, MapPin, Maximize2, Phone, Store, X } from 'lucide-react';
import { useState } from 'react';
import {
  AUTHORS_DIRECTORY,
  BOOKS_CATALOG,
  type Language,
  PUBLISHER_INFO,
  toBnDigits,
} from '../data/catalog';

interface AboutSectionProps {
  lang: Language;
  onExploreBooks: () => void;
}

interface GalleryPhoto {
  src: string;
  titleBn: string;
  titleEn: string;
  captionBn: string;
  captionEn: string;
}

const ABOUT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: '/assets/aistudio/FB_IMG_1581218077175_1175644a.jpg',
    titleBn: 'গল্পকার ৬ষ্ঠ বর্ষে আনন্দ সম্মিলন ২০২০ — আলোচনা মঞ্চ',
    titleEn: 'Golpokar 6th Anniversary Gathering 2020 — Keynote Stage',
    captionBn:
      'ঢাকা বিশ্ববিদ্যালয়ের সামাজিক বিজ্ঞান ভবনের মুজাফ্ফর আহমেদ চৌধুরী মিলনায়তনে (৮ ফেব্রুয়ারি ২০২০) ৬ষ্ঠ বর্ষপূর্তি উৎসব ও সাহিত্য আলোচনায় বরেণ্য অতিথি ও কথাশিল্পীরা।',
    captionEn:
      'Distinguished writers and guests at Muzaffar Ahmed Chowdhury Auditorium, University of Dhaka (8 Feb 2020) during Golpokar’s 6th anniversary gathering.',
  },
  {
    src: '/assets/aistudio/FB_IMG_1581218218134_b46e3b96.jpg',
    titleBn: 'আনন্দ সম্মিলন ২০২০ — লেখক ও গুণীজনদের সম্মাননা',
    titleEn: 'Joyful Gathering 2020 — Writers & Award Recipients',
    captionBn:
      'ঢাকা বিশ্ববিদ্যালয় মিলনায়তনে গল্পকার আনন্দ সম্মিলনে পুরস্কারপ্রাপ্ত তরুণ গল্পকার, লেখক ও অতিথিদের সম্মিলিত আনন্দঘন মুহূর্ত।',
    captionEn:
      'Award-winning storytellers, authors, and honored guests standing together with Golpokar editions at the University of Dhaka.',
  },
  {
    src: '/assets/aistudio/3-13_787c84aa.jpg',
    titleBn: 'চট্টগ্রাম সরকারি মহিলা কলেজে ধারাবাহিক গল্পবলা প্রতিযোগিতা',
    titleEn: 'Serial Storytelling Competition — Chattogram Govt. Women’s College',
    captionBn:
      'বাংলা ভাষার একমাত্র গল্পবিষয়ক মাসিক পত্রিকা গল্পকারের উদ্যোগে চট্টগ্রাম সরকারি মহিলা কলেজে আয়োজিত গল্পবলা প্রতিযোগিতায় অতিথিবৃন্দ ও বিজয়ী শিক্ষার্থীরা।',
    captionEn:
      'Students holding Golpokar issues alongside faculty guests during the serial storytelling competition at Chattogram Govt. Women’s College.',
  },
  {
    src: '/assets/aistudio/5W1A2482_e1c54067.JPG',
    titleBn: 'শিক্ষার্থীদের হাতে গল্পকার — সারাদেশে পাঠ-আন্দোলন',
    titleEn: 'Golpokar Reading Movement Across Campuses',
    captionBn:
      'বিশাল মিলনায়তনজুড়ে শত শত শিক্ষার্থীর হাতে হাতে গল্পকার পত্রিকা ও গল্পের বই—নতুন প্রজন্মকে গল্পপাঠ ও সৃজনশীল লেখালেখিতে অনুপ্রাণিত করার এক অবিস্মরণীয় দৃশ্য।',
    captionEn:
      'Hundreds of students raising copies of Golpokar magazine together in celebration of youth storytelling and creative reading.',
  },
];

export function AboutSection({ lang, onExploreBooks }: AboutSectionProps) {
  const isBn = lang === 'bn';
  const orderableCount = BOOKS_CATALOG.filter((b) => !b.isSpotlight).length;
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  return (
    <section
      id="about"
      className="scroll-mt-20 relative bg-[#fffaf0]/95 backdrop-blur-[2px] border-b-4 border-[#0d4652]/80 py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
        {/* Top Narrative & Contact Card */}
        <div className="bg-white border-2 border-amber-300/80 rounded-2xl p-4 sm:p-10 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#c81922] tracking-wide">
                {isBn
                  ? 'আমাদের সম্পর্কে · গল্পকার প্রকাশনা ও সাহিত্য আন্দোলন'
                  : 'About Golpokar · Publishing House & Literary Movement'}
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-950 text-balance">
                {isBn
                  ? '১২ বছরের সাহিত্যযাত্রায় গল্পকার'
                  : 'Twelve Years of Golpokar in Bengali Literature'}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
              {isBn
                ? '“গল্পকার” বাংলা ভাষার একমাত্র গল্পবিষয়ক মাসিক পত্রিকা ও একটি মননশীল প্রকাশনা প্রতিষ্ঠান। ঢাকার কাঁঠালবাগানের ১১/৬ ফ্রি স্কুল স্ট্রিট থেকে গত এক যুগেরও বেশি সময় ধরে মৌলিক কথাসাহিত্য, বিশ্বসাহিত্যের মানসম্পন্ন অনুবাদ, ইতিহাস, কাব্য ও গবেষণাধর্মী গ্রন্থ প্রকাশ করে আসছে।'
                : 'Golpokar is Bangladesh’s dedicated monthly short-story magazine and independent literary publishing house based on Free School Street in Katalbagan, Dhaka. For over twelve years we have championed original Bengali fiction, world-literature translations, history, poetry, and archival scholarship.'}
            </p>

            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
              {isBn
                ? 'শুধু বই ও পত্রিকা প্রকাশই নয়—নতুন প্রজন্মের মাঝে গল্পপাঠ ও সৃজনশীল চর্চা ছড়িয়ে দিতে গল্পকার নিয়মিত আয়োজন করে আসছে ঢাকা বিশ্ববিদ্যালয়ে আনন্দ সম্মিলন এবং সারাদেশের স্কুল ও কলেজগুলোতে ধারাবাহিক গল্পবলা প্রতিযোগিতা। দেশের বাতিঘর, বেঙ্গল বই ও রকমারি.কম-এর পাশাপাশি আমাদের নিজস্ব অনলাইন স্টোর থেকে ৩০% কমিশনে মুদ্রিত বই এবং মাত্র ৫০ টাকায় (আন্তর্জাতিক $1) ডিজিটাল PDF পাওয়া যাচ্ছে।'
                : 'Beyond publishing books and our monthly magazine, Golpokar organizes literary gatherings at the University of Dhaka and nationwide student storytelling competitions across schools and colleges. Books are available at Baatighor, Bengal Boi, Rokomari.com, and directly through Golpokar Online.'}
            </p>

            {/* Quick Facts Strip */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2 tabular-nums">
              <div className="p-2.5 sm:p-3.5 rounded-xl bg-amber-50 border border-amber-200">
                <p className="text-base sm:text-2xl font-bold text-[#c81922]">
                  {isBn ? toBnDigits(orderableCount) : orderableCount}+
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs font-semibold text-zinc-700 leading-snug">
                  {isBn ? 'প্রকাশিত বই' : 'Published Books'}
                </p>
              </div>
              <div className="p-2.5 sm:p-3.5 rounded-xl bg-teal-50 border border-teal-200">
                <p className="text-base sm:text-2xl font-bold text-[#0d4652]">
                  {isBn ? toBnDigits(AUTHORS_DIRECTORY.length) : AUTHORS_DIRECTORY.length}+
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs font-semibold text-zinc-700 leading-snug">
                  {isBn ? 'লেখক ও অনুবাদক' : 'Authors & Translators'}
                </p>
              </div>
              <div className="p-2.5 sm:p-3.5 rounded-xl bg-rose-50 border border-rose-200">
                <p className="text-base sm:text-2xl font-bold text-[#9f1219]">
                  {isBn ? '১২তম বর্ষ' : 'Year 12'}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs font-semibold text-zinc-700 leading-snug">
                  {isBn ? 'মাসিক পত্রিকা' : 'Monthly Magazine'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Contact & Distribution Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0d4652] to-[#082d35] text-white rounded-2xl p-6 sm:p-7 space-y-5 shadow-lg">
            <h3 className="text-lg sm:text-xl font-bold text-amber-300">
              {isBn ? 'ঠিকানা, পরিবেশনা ও যোগাযোগ' : 'Address, Distribution & Contact'}
            </h3>

            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs text-teal-200 font-medium">
                    {isBn ? 'প্রকাশনা কার্যালয়' : 'Publishing Office'}
                  </p>
                  <p className="mt-0.5 text-white font-medium">
                    {isBn ? PUBLISHER_INFO.addressBn : PUBLISHER_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-amber-300 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs text-teal-200 font-medium">
                    {isBn ? 'বিকাশ / নগদ ও অর্ডার হটলাইন' : 'bKash / Nagad & Order Desk'}
                  </p>
                  <p className="mt-0.5 font-mono text-white font-semibold tabular-nums">
                    {PUBLISHER_INFO.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Store className="w-4 h-4 text-amber-300 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs text-teal-200 font-medium">
                    {isBn ? 'পরিবেশক বুকশপ' : 'Bookstore Partners'}
                  </p>
                  <p className="mt-0.5 text-white">
                    {isBn
                      ? 'বাতিঘর, বেঙ্গল বই, রকমারি.কম ও গল্পকার অনলাইন'
                      : 'Baatighor, Bengal Boi, Rokomari.com & Golpokar Online'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe className="w-4 h-4 text-amber-300 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-xs text-teal-200 font-medium">
                    {isBn ? 'ওয়েবসাইট ও ফেসবুক পেজ' : 'Website & Facebook'}
                  </p>
                  <a
                    href={PUBLISHER_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block text-amber-200 hover:text-white underline underline-offset-4"
                  >
                    facebook.com/golpokarbangla
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/15 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onExploreBooks}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-950 bg-amber-300 hover:bg-amber-200 rounded-lg transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isBn ? 'সকল বই দেখুন' : 'Browse All Books'}</span>
              </button>
              <a
                href="#magazine"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-white/15 hover:bg-white/25 rounded-lg transition-colors"
              >
                <span>{isBn ? 'গল্পকার পত্রিকা' : 'Monthly Magazine'}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4-Photo Gallery of Golpokar Events, Competitions & Literary Gatherings */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-amber-300/80">
            <div>
              <p className="text-xs font-semibold text-[#c81922] tracking-wide">
                {isBn
                  ? 'স্মৃতির অ্যালবাম · সাহিত্য সম্মিলন ও প্রতিযোগিতা'
                  : 'Memory Album · Literary Gatherings & Campus Events'}
              </p>
              <h3 className="mt-1 text-xl sm:text-2xl font-bold text-zinc-950">
                {isBn
                  ? 'গল্পকারের পথচলার কিছু আলোকচিত্র'
                  : 'Moments from Golpokar’s Literary Journey'}
              </h3>
            </div>
            <p className="text-xs text-zinc-600">
              {isBn ? 'ছবিতে ক্লিক করে বড় করে দেখুন' : 'Click any photo to view full size'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_GALLERY_PHOTOS.map((photo) => (
              <article
                key={photo.src}
                className="bg-white border border-amber-300/80 rounded-2xl overflow-hidden shadow-sm flex flex-col hover:shadow-md transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="relative w-full aspect-[16/10] bg-zinc-900 overflow-hidden group cursor-pointer"
                  aria-label={isBn ? photo.titleBn : photo.titleEn}
                >
                  <img
                    src={photo.src}
                    alt={isBn ? photo.titleBn : photo.titleEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/75 text-white text-[11px] font-semibold group-hover:bg-[#c81922] transition-colors">
                    <Maximize2 className="w-3 h-3" aria-hidden="true" />
                    <span>{isBn ? 'বড় করে দেখুন' : 'Expand'}</span>
                  </span>
                </button>

                <div className="p-4 sm:p-5 space-y-1.5 flex-1">
                  <h4 className="text-base font-bold text-zinc-950 leading-snug">
                    {isBn ? photo.titleBn : photo.titleEn}
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    {isBn ? photo.captionBn : photo.captionEn}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Event Photos */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2.5 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={isBn ? lightboxPhoto.titleBn : lightboxPhoto.titleEn}
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92vh] flex flex-col bg-white rounded-2xl overflow-hidden border border-amber-300 shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 sm:px-5 py-3 bg-[#fffdf8] border-b border-amber-200 flex items-center justify-between gap-3 shrink-0">
              <h4 className="text-xs sm:text-base font-bold text-zinc-950 truncate">
                {isBn ? lightboxPhoto.titleBn : lightboxPhoto.titleEn}
              </h4>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label={isBn ? 'বন্ধ করুন' : 'Close'}
                className="w-9 h-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-700 hover:bg-zinc-100 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-zinc-950 flex items-center justify-center flex-1 min-h-0 overflow-hidden">
              <img
                src={lightboxPhoto.src}
                alt={isBn ? lightboxPhoto.titleBn : lightboxPhoto.titleEn}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[68vh] object-contain"
              />
            </div>
            <p className="px-4 sm:px-5 py-3 text-xs sm:text-sm text-zinc-700 bg-[#fffdf8] border-t border-amber-200 shrink-0">
              {isBn ? lightboxPhoto.captionBn : lightboxPhoto.captionEn}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
