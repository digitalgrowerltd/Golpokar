import { Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { type BookItem, type Language, PUBLISHER_INFO } from '../data/catalog';

interface SpotlightHeroProps {
  lang: Language;
  spotlightBook: BookItem;
  onAddToCart: (book: BookItem, format: 'pdf' | 'print') => void;
}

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
          {/* Left Column: Title + Single Coming Soon E-Commerce Button */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-5 sm:gap-7 py-1 sm:py-2">
            <div className="space-y-4 sm:space-y-6">
              <div className="space-y-2.5 sm:space-y-3">
                <p className="text-xs sm:text-sm font-semibold text-amber-300 tracking-wide drop-shadow-xs">
                  {isBn
                    ? 'গল্পকার প্রকাশনা · ১২তম বর্ষের বিশেষ নিবেদন'
                    : 'Golpokar Publications · Year 12 Featured Edition'}
                </p>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.18] text-balance drop-shadow-md">
                  {isBn ? 'মেয়েটির কোন দোষ ছিল না' : 'Meyetir Kono Dosh Chilo Na'}
                </h1>

                {!isBn && (
                  <p className="text-base sm:text-lg font-medium text-amber-200 drop-shadow-xs">
                    The Girl Was Blameless
                  </p>
                )}
              </div>
            </div>

            {/* Single Upcoming E-Commerce Button (Not Orderable Yet) */}
            <div className="pt-1 sm:pt-2">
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

          {/* Right Column: User's 3rd Image with Animated Flowing Crimson Tears */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[460px] aspect-[420/460] rounded-2xl overflow-hidden border-2 border-amber-300/60 shadow-2xl bg-[#c9c3bc]">
              {/* Subtle breathing living-canvas container */}
              <motion.div
                className="relative w-full h-full"
                animate={{ scale: [1, 1.028, 1] }}
                transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              >
                <img
                  src={PUBLISHER_INFO.spotlightImage}
                  alt={
                    isBn
                      ? 'মেয়েটির কোন দোষ ছিল না — চিত্রকর্ম'
                      : 'Meyetir Kono Dosh Chilo Na — Illustrated Artwork'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                {/* Precision-aligned SVG overlay matching 420x460 coordinates of image 3 */}
                <svg
                  viewBox="0 0 420 460"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="tearGlow" cx="50%" cy="40%" r="60%">
                      <stop offset="0%" stopColor="#ff4d3b" stopOpacity="0.95" />
                      <stop offset="55%" stopColor="#cc1406" stopOpacity="0.92" />
                      <stop offset="100%" stopColor="#7a0600" stopOpacity="0.88" />
                    </radialGradient>
                    <linearGradient id="streamSheen" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#ff6b57" stopOpacity="0" />
                      <stop offset="45%" stopColor="#ff6b57" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#b30b00" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Glistening wet pulse inside left & right crimson eye pools */}
                  <motion.ellipse
                    cx="120"
                    cy="198"
                    rx="18"
                    ry="5"
                    fill="#ff5c47"
                    opacity={0.35}
                    animate={{ opacity: [0.15, 0.55, 0.15], scaleX: [0.94, 1.04, 0.94] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.ellipse
                    cx="312"
                    cy="126"
                    rx="16"
                    ry="4.5"
                    fill="#ff5c47"
                    opacity={0.35}
                    animate={{ opacity: [0.2, 0.55, 0.2], scaleX: [0.95, 1.04, 0.95] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
                  />

                  {/* Left Eye Flowing Crimson Tear Stream + Falling Droplets */}
                  <motion.line
                    x1="120"
                    y1="202"
                    x2="233"
                    y2="460"
                    stroke="url(#streamSheen)"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    strokeDasharray="38 110"
                    animate={{ strokeDashoffset: [148, -148] }}
                    transition={{ duration: 4.4, repeat: Infinity, ease: 'linear' }}
                  />

                  <motion.g
                    initial={{ x: 118, y: 198, opacity: 0 }}
                    animate={{
                      x: [118, 148, 195, 233],
                      y: [198, 268, 374, 462],
                      opacity: [0, 0.95, 0.95, 0],
                      scale: [0.65, 1.05, 1.12, 0.85],
                    }}
                    transition={{
                      duration: 4.2,
                      repeat: Infinity,
                      ease: 'easeIn',
                    }}
                  >
                    <path
                      d="M0,-9 C4,-2 6,3 6,6 A6,6 0 1,1 -6,6 C-6,3 -4,-2 0,-9 Z"
                      fill="url(#tearGlow)"
                    />
                    <circle cx="-1.5" cy="5.5" r="1.4" fill="#ffd2cc" opacity="0.85" />
                  </motion.g>

                  <motion.g
                    initial={{ x: 121, y: 202, opacity: 0 }}
                    animate={{
                      x: [121, 160, 206, 236],
                      y: [202, 290, 396, 464],
                      opacity: [0, 0.88, 0.9, 0],
                      scale: [0.55, 0.9, 0.95, 0.75],
                    }}
                    transition={{
                      duration: 4.2,
                      repeat: Infinity,
                      ease: 'easeIn',
                      delay: 2.1,
                    }}
                  >
                    <path
                      d="M0,-7 C3,-1.5 4.5,2 4.5,4.5 A4.5,4.5 0 1,1 -4.5,4.5 C-4.5,2 -3,-1.5 0,-7 Z"
                      fill="url(#tearGlow)"
                    />
                  </motion.g>

                  {/* Right Eye Flowing Crimson Tear Stream + Falling Droplet */}
                  <motion.line
                    x1="312"
                    y1="128"
                    x2="373"
                    y2="300"
                    stroke="url(#streamSheen)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeDasharray="30 90"
                    animate={{ strokeDashoffset: [120, -120] }}
                    transition={{ duration: 3.9, repeat: Infinity, ease: 'linear', delay: 0.9 }}
                  />

                  <motion.g
                    initial={{ x: 312, y: 128, opacity: 0 }}
                    animate={{
                      x: [312, 336, 360, 373, 376],
                      y: [128, 194, 260, 300, 342],
                      opacity: [0, 0.95, 0.95, 0.9, 0],
                      scale: [0.6, 1, 1.05, 1.15, 0.7],
                    }}
                    transition={{
                      duration: 4.6,
                      repeat: Infinity,
                      ease: 'easeIn',
                      delay: 0.9,
                    }}
                  >
                    <path
                      d="M0,-8 C3.5,-1.5 5,2.5 5,5 A5,5 0 1,1 -5,5 C-5,2.5 -3.5,-1.5 0,-8 Z"
                      fill="url(#tearGlow)"
                    />
                    <circle cx="-1.2" cy="4.8" r="1.2" fill="#ffd2cc" opacity="0.85" />
                  </motion.g>
                </svg>

                {/* Subtle wet specular shimmer on paper */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none"
                  animate={{ opacity: [0.15, 0.4, 0.15] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  aria-hidden="true"
                />
              </motion.div>

              {/* Title Plate at bottom of artwork */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5 sm:p-6">
                <p className="text-xl sm:text-2xl font-bold text-amber-100 font-editorial">
                  মেয়েটির কোন দোষ ছিল না
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
