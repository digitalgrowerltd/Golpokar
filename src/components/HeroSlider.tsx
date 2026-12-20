import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  type KeyboardEvent,
  type TouchEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { type Language, toBnDigits } from '../data/catalog';

interface HeroSliderProps {
  lang: Language;
}

interface HeroSlide {
  id: string;
  src: string;
  fit: 'cover' | 'contain';
  objectPosition: string;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  altBn: string;
  altEn: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'anniversary-2020',
    src: '/assets/aistudio/FB_IMG_1581218077175_1175644a.jpg',
    fit: 'cover',
    objectPosition: 'object-[50%_62%]',
    titleBn: 'গল্পকার ৬ষ্ঠ বর্ষে আনন্দ সম্মিলন ২০২০',
    titleEn: 'Golpokar 6th Anniversary Gathering 2020',
    subtitleBn:
      'মুজাফ্ফর আহমেদ চৌধুরী মিলনায়তন, সামাজিক বিজ্ঞান ভবন, ঢাকা বিশ্ববিদ্যালয় · ৮ ফেব্রুয়ারি ২০২০',
    subtitleEn:
      'Muzaffar Ahmed Chowdhury Auditorium, University of Dhaka · 8 February 2020',
    altBn: 'ঢাকা বিশ্ববিদ্যালয়ের মিলনায়তনে গল্পকার ৬ষ্ঠ বর্ষে আনন্দ সম্মিলন ২০২০-এর অতিথিবৃন্দ',
    altEn: 'Guests seated at Golpokar 6th Anniversary Gathering 2020 at the University of Dhaka',
  },
  {
    id: 'storytelling-chattogram',
    src: '/assets/aistudio/3-13_787c84aa.jpg',
    fit: 'contain',
    objectPosition: 'object-center',
    titleBn: 'গল্পকার ধারাবাহিক গল্পবলা প্রতিযোগিতা',
    titleEn: 'Golpokar Serial Storytelling Competition',
    subtitleBn: 'চট্টগ্রাম সরকারি মহিলা কলেজে অতিথিদের সাথে প্রতিযোগীরা',
    subtitleEn: 'Participants with guests at Chattogram Govt. Women’s College',
    altBn: 'চট্টগ্রাম সরকারি মহিলা কলেজে গল্পকার ধারাবাহিক গল্পবলা প্রতিযোগিতায় অতিথি ও শিক্ষার্থীরা',
    altEn: 'Students and guests at Golpokar storytelling competition in Chattogram',
  },
  {
    id: 'campus-movement',
    src: '/assets/aistudio/5W1A2482_e1c54067.JPG',
    fit: 'contain',
    objectPosition: 'object-center',
    titleBn: 'শিক্ষার্থীদের হাতে গল্পকার — সারাদেশে পাঠ-আন্দোলন',
    titleEn: 'Golpokar Reading Movement Across Campuses',
    subtitleBn:
      'নতুন প্রজন্মকে গল্পপাঠ ও সৃজনশীল চর্চায় অনুপ্রাণিত করার আনন্দঘন মুহূর্ত',
    subtitleEn:
      'Hundreds of students celebrating storytelling and creative reading with Golpokar',
    altBn: 'মিলনায়তনজুড়ে শত শত শিক্ষার্থীর হাতে গল্পকার পত্রিকা',
    altEn: 'Hundreds of students holding up copies of Golpokar magazine in an auditorium',
  },
];

const AUTO_ADVANCE_MS = 5500;
const SWIPE_THRESHOLD_PX = 45;

export function HeroSlider({ lang }: HeroSliderProps) {
  const isBn = lang === 'bn';
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(((index % totalSlides) + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused || isHovered || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => (prev + 1) % totalSlides);
      }
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, prefersReducedMotion, totalSlides]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(deltaX) > SWIPE_THRESHOLD_PX && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const activeSlide = HERO_SLIDES[activeIndex];
  const counterLabel = isBn
    ? `${toBnDigits(activeIndex + 1)}/${toBnDigits(totalSlides)}`
    : `${activeIndex + 1}/${totalSlides}`;

  return (
    <section
      id="hero-slider"
      aria-roledescription="carousel"
      aria-label={isBn ? 'গল্পকার হিরো স্লাইডার' : 'Golpokar hero gallery slider'}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      className="relative w-full bg-zinc-950 border-b-4 border-amber-400/80 overflow-hidden outline-none"
    >
      {/* Image Stage */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full aspect-[1080/629] sm:aspect-auto sm:h-[420px] md:h-[490px] lg:h-[560px] xl:h-[620px] max-w-[1440px] mx-auto bg-zinc-950 overflow-hidden select-none touch-pan-y"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const isCover = slide.fit === 'cover';
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Ambient blurred backdrop only for contain-fit panoramic/captioned slides */}
              {!isCover && (
                <>
                  <img
                    src={slide.src}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl opacity-35"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-zinc-950/25"
                    aria-hidden="true"
                  />
                </>
              )}

              <img
                src={slide.src}
                alt={isBn ? slide.altBn : slide.altEn}
                referrerPolicy="no-referrer"
                loading={idx === 0 ? 'eager' : 'lazy'}
                draggable={false}
                className={`relative w-full h-full ${
                  isCover
                    ? `object-cover ${slide.objectPosition}`
                    : `object-contain ${slide.objectPosition} px-1 sm:px-2`
                }`}
              />
            </div>
          );
        })}

        {/* Previous / Next Controls */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label={isBn ? 'পূর্ববর্তী স্লাইড' : 'Previous slide'}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-zinc-950/70 hover:bg-[#c81922] text-white border border-white/25 backdrop-blur-sm flex items-center justify-center transition-colors shadow-lg cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label={isBn ? 'পরবর্তী স্লাইড' : 'Next slide'}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-zinc-950/70 hover:bg-[#c81922] text-white border border-white/25 backdrop-blur-sm flex items-center justify-center transition-colors shadow-lg cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
        </button>
      </div>

      {/* Caption & Slide Controls Bar (kept below photo so faces and banner text stay unobstructed) */}
      <div className="relative z-20 bg-gradient-to-r from-[#082d35] via-[#0d4652] to-[#082d35] border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base lg:text-lg font-bold text-amber-300 leading-snug line-clamp-2 sm:line-clamp-1">
              {isBn ? activeSlide.titleBn : activeSlide.titleEn}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-teal-50/90 leading-snug line-clamp-2 sm:line-clamp-1">
              {isBn ? activeSlide.subtitleBn : activeSlide.subtitleEn}
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            {/* Dot Indicators */}
            <div className="flex items-center gap-2" role="tablist" aria-label={isBn ? 'স্লাইড নির্বাচন' : 'Select slide'}>
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={
                      isBn
                        ? `স্লাইড ${toBnDigits(idx + 1)}: ${slide.titleBn}`
                        : `Slide ${idx + 1}: ${slide.titleEn}`
                    }
                    onClick={() => goTo(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      isActive
                        ? 'w-7 bg-amber-300'
                        : 'w-2.5 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-white/90 tabular-nums min-w-[2.25rem] text-center">
                {counterLabel}
              </span>
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={
                  isPaused
                    ? isBn
                      ? 'স্লাইড চালু করুন'
                      : 'Play slideshow'
                    : isBn
                      ? 'স্লাইড বিরাম দিন'
                      : 'Pause slideshow'
                }
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
                ) : (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
