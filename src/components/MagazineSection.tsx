import { Download, FileText, Maximize2, Newspaper, X } from 'lucide-react';
import { useState } from 'react';
import {
  type Language,
  LITERARY_NEWS,
  type LiteraryNewsItem,
  MAGAZINE_ISSUE,
  PUBLISHER_INFO,
} from '../data/catalog';

interface MagazineSectionProps {
  lang: Language;
}

export function MagazineSection({ lang }: MagazineSectionProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [activeNewsModal, setActiveNewsModal] = useState<LiteraryNewsItem | null>(null);
  const isBn = lang === 'bn';
  const currentExcerpt = MAGAZINE_ISSUE.excerpts[activeTab] || MAGAZINE_ISSUE.excerpts[0];

  return (
    <section
      id="magazine"
      className="scroll-mt-20 relative bg-gradient-to-br from-[#4d0d18]/96 via-[#6b1423]/96 to-[#2c070e]/96 text-white border-b-4 border-amber-400/70 py-10 sm:py-14 lg:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
        {/* Part 1: Monthly Magazine Cover (2nd attached image) & Readable Excerpts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Authentic Sept-Oct 2026 Golpokar Magazine Cover + PDF Download */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#fffdf8] text-zinc-950 border-2 border-amber-300/60 rounded-2xl p-4 sm:p-6 space-y-5 sm:space-y-6 shadow-xl">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-600">
                <span className="font-bold text-[#c81922]">
                  {isBn ? MAGAZINE_ISSUE.issueCode : MAGAZINE_ISSUE.issueCodeEn}
                </span>
                <span aria-hidden="true">·</span>
                <span>{isBn ? MAGAZINE_ISSUE.dateBn : MAGAZINE_ISSUE.dateEn}</span>
              </div>

              <h2 className="text-xl sm:text-3xl font-bold text-zinc-950 leading-tight text-balance">
                {isBn ? MAGAZINE_ISSUE.titleBn : MAGAZINE_ISSUE.titleEn}
              </h2>

              <p className="text-xs sm:text-sm text-zinc-600">
                {isBn ? MAGAZINE_ISSUE.subtitleBn : MAGAZINE_ISSUE.subtitleEn}
              </p>

              <div className="rounded-xl overflow-hidden border border-amber-200 bg-zinc-900/5 flex items-center justify-center">
                <img
                  src={PUBLISHER_INFO.magazineImage}
                  alt={isBn ? MAGAZINE_ISSUE.titleBn : MAGAZINE_ISSUE.titleEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[420px] sm:max-h-[460px] object-contain"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-amber-200 space-y-3">
              <div className="flex items-center justify-between text-xs text-zinc-600 tabular-nums">
                <span>
                  {MAGAZINE_ISSUE.pages}{' '}
                  {isBn ? 'পৃষ্ঠা · সম্পূর্ণ সংস্করণ' : 'Pages · Complete Issue'}
                </span>
                <span className="font-mono font-semibold text-zinc-800">
                  {MAGAZINE_ISSUE.pdfSize}
                </span>
              </div>

              <a
                href="/api/magazine/download"
                download="Golpokar_Monthly_Magazine_Issue_12_06.pdf"
                className="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 min-h-[44px] text-xs sm:text-sm font-semibold text-white text-center leading-snug bg-[#c81922] hover:bg-[#a61219] rounded-lg transition-colors"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isBn
                    ? 'পুরো মাসিক পত্রিকা ডাউনলোড করুন (PDF)'
                    : 'Download Full Magazine Issue (PDF)'}
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Readable Excerpts Directly on Page */}
          <div className="lg:col-span-7 bg-[#fffdf8] text-zinc-950 border-2 border-amber-300/60 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-amber-200">
                <div className="flex items-center gap-2 text-sm font-bold text-zinc-900">
                  <FileText className="w-4 h-4 text-[#c81922]" aria-hidden="true" />
                  <span>
                    {isBn
                      ? 'চলতি সংখ্যা থেকে নির্বাচিত পাঠ'
                      : 'Selected Excerpts from This Issue'}
                  </span>
                </div>

                {/* Excerpt Selector Tabs */}
                <div
                  className="flex flex-wrap items-center gap-1 p-1 bg-amber-50 border border-amber-200 rounded-lg"
                  role="tablist"
                  aria-label={isBn ? 'পত্রিকার অংশ' : 'Magazine sections'}
                >
                  {MAGAZINE_ISSUE.excerpts.map((item, idx) => (
                    <button
                      key={item.titleEn}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === idx}
                      onClick={() => setActiveTab(idx)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeTab === idx
                          ? 'bg-[#c81922] text-white shadow-xs'
                          : 'text-zinc-700 hover:text-zinc-950'
                      }`}
                    >
                      {isBn ? item.sectionBn : item.sectionEn}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Excerpt Prose */}
              <article className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-zinc-600">
                  <span className="font-bold text-[#c81922]">
                    {isBn ? currentExcerpt.sectionBn : currentExcerpt.sectionEn}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{isBn ? currentExcerpt.authorBn : currentExcerpt.authorEn}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-zinc-950 leading-snug">
                  {isBn ? currentExcerpt.titleBn : currentExcerpt.titleEn}
                </h3>

                <p className="text-base text-zinc-700 leading-[1.85] whitespace-pre-line">
                  {isBn ? currentExcerpt.bodyBn : currentExcerpt.bodyEn}
                </p>
              </article>

              {/* Compact preview list of all 3 pieces */}
              <div className="pt-6 border-t border-amber-200 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {MAGAZINE_ISSUE.excerpts.map((ex, idx) => (
                  <button
                    key={ex.titleEn}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      activeTab === idx
                        ? 'border-[#c81922] bg-amber-50'
                        : 'border-amber-200/80 hover:border-amber-400 bg-white'
                    }`}
                  >
                    <p className="text-[11px] font-semibold text-[#c81922]">
                      {isBn ? ex.sectionBn : ex.sectionEn}
                    </p>
                    <p className="mt-1 text-sm font-bold text-zinc-950 line-clamp-1">
                      {isBn ? ex.titleBn : ex.titleEn}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-600 truncate">
                      {isBn ? ex.authorBn : ex.authorEn}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-600">
              <span>{isBn ? MAGAZINE_ISSUE.editorBn : MAGAZINE_ISSUE.editorEn}</span>
              <a
                href="/api/magazine/download"
                download="Golpokar_Monthly_Magazine_Issue_12_06.pdf"
                className="font-bold text-[#c81922] hover:underline whitespace-nowrap shrink-0"
              >
                {isBn
                  ? 'পুরো সংখ্যা পড়তে PDF ডাউনলোড করুন →'
                  : 'Download full issue PDF to continue reading →'}
              </a>
            </div>
          </div>
        </div>

        {/* Part 2: Arts & Literary News Showcase (Images 3, 4, 5) */}
        <div id="literary-news" className="scroll-mt-20 pt-4 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-white/20">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 tracking-wide">
                <Newspaper className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isBn
                    ? 'শিল্প-সাহিত্য সংবাদ ও পাঠ প্রতিক্রিয়া'
                    : 'Arts & Literary News · Golpokar Archive'}
                </span>
              </div>
              <h3 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
                {isBn
                  ? 'বিশ্বসাহিত্য ও নোবেল বিশেষ সংবাদ'
                  : 'World Literature & Nobel Highlights'}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-amber-100/85">
              {isBn
                ? 'যেকোনো সংবাদের পাতায় ক্লিক করে সম্পূর্ণ লেখাটি বড় করে পড়ুন'
                : 'Click any feature page to read in full-screen detail'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {LITERARY_NEWS.map((news) => (
              <article
                key={news.id}
                className="bg-[#fffdf8] text-zinc-950 border-2 border-amber-300/60 rounded-2xl overflow-hidden flex flex-col shadow-xl transition-transform duration-200 hover:-translate-y-1"
              >
                <button
                  type="button"
                  onClick={() => setActiveNewsModal(news)}
                  className="relative w-full aspect-[3/4] bg-zinc-100 overflow-hidden cursor-pointer group"
                  aria-label={isBn ? news.titleBn : news.titleEn}
                >
                  <img
                    src={news.image}
                    alt={isBn ? news.titleBn : news.titleEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/75 text-white text-xs font-semibold group-hover:bg-[#c81922] transition-colors">
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isBn ? 'বড় করে পড়ুন' : 'Read Page'}</span>
                  </span>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#c81922]">
                      {isBn ? news.tagBn : news.tagEn}
                    </p>
                    <h4 className="mt-1.5 text-lg font-bold text-zinc-950 leading-snug">
                      {isBn ? news.titleBn : news.titleEn}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-zinc-600 line-clamp-3 leading-relaxed">
                      {isBn ? news.summaryBn : news.summaryEn}
                    </p>
                  </div>
                  <p className="pt-3 border-t border-amber-200 text-xs text-zinc-500">
                    {isBn ? news.bylineBn : news.bylineEn}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Part 3: Golpokar Community & Storytelling Competition Highlight Strip */}
        <div className="bg-white/10 border border-amber-300/35 rounded-2xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 rounded-xl overflow-hidden border border-amber-200/40 bg-black/30">
            <img
              src={PUBLISHER_INFO.communityEventPhoto}
              alt={
                isBn
                  ? 'গল্পকার ধারাবাহিক গল্পবলা প্রতিযোগিতা'
                  : 'Golpokar Storytelling Competition Event'
              }
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="md:col-span-7 space-y-2">
            <p className="text-xs font-semibold text-amber-300 tracking-wide">
              {isBn
                ? 'গল্পকার সাহিত্য আন্দোলন · সারাদেশে'
                : 'Golpokar Literary Movement · Nationwide'}
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {isBn
                ? 'গল্পকার ধারাবাহিক গল্পবলা প্রতিযোগিতা ও পাঠক আসর'
                : 'Golpokar Storytelling Competitions & Campus Circles'}
            </h3>
            <p className="text-sm text-amber-50/90 leading-relaxed">
              {isBn
                ? 'তরুণ লেখক ও পাঠকদের সাথে যুক্ত হয়ে বাংলা গল্পচর্চাকে এগিয়ে নিতে নিয়মিত আয়োজিত হচ্ছে গল্পকার গল্পবলা প্রতিযোগিতা ও সাহিত্য আসর।'
                : 'Bringing young writers and campus readers together across Bangladesh through storytelling competitions, literary salons, and Golpokar Monthly Magazine.'}
            </p>
          </div>
        </div>
      </div>

      {/* Full-Page Reader Modal for Literary News Pages (3, 4, 5) */}
      {activeNewsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2.5 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={isBn ? activeNewsModal.titleBn : activeNewsModal.titleEn}
          onClick={() => setActiveNewsModal(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white text-zinc-950 rounded-2xl overflow-hidden border border-amber-300 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 sm:px-5 py-3 sm:py-3.5 border-b border-zinc-200 flex items-center justify-between gap-3 bg-[#fffdf8] shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-semibold text-[#c81922]">
                  {isBn ? activeNewsModal.tagBn : activeNewsModal.tagEn}
                </p>
                <h4 className="text-xs sm:text-base font-bold text-zinc-950 truncate">
                  {isBn ? activeNewsModal.titleBn : activeNewsModal.titleEn}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveNewsModal(null)}
                aria-label={isBn ? 'বন্ধ করুন' : 'Close reader'}
                className="w-9 h-9 rounded-lg border border-zinc-200 flex items-center justify-center text-zinc-700 hover:bg-zinc-100 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto bg-zinc-100 p-2 sm:p-4 flex justify-center">
              <img
                src={activeNewsModal.image}
                alt={isBn ? activeNewsModal.titleBn : activeNewsModal.titleEn}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-w-3xl rounded-lg shadow-sm object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
