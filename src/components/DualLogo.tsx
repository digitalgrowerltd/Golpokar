import { PUBLISHER_INFO } from '../data/catalog';

interface DualLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export function DualLogo({ size = 'sm' }: DualLogoProps) {
  const heightClass =
    size === 'lg'
      ? 'h-6 sm:h-9'
      : size === 'md'
        ? 'h-5 sm:h-7'
        : 'h-[18px] sm:h-6';

  const enTextClass =
    size === 'lg'
      ? 'text-[1.15rem] sm:text-[1.75rem]'
      : size === 'md'
        ? 'text-[1rem] sm:text-[1.45rem]'
        : 'text-[0.9rem] sm:text-[1.25rem]';

  return (
    <div className="inline-flex items-center gap-1.5 sm:gap-2.5 max-w-full shrink-0">
      {/* Ultra-sharp Transparent Crimson PNG of Bengali Logo (গল্পকার) */}
      <img
        src={PUBLISHER_INFO.logoBnPath}
        alt="গল্পকার"
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto max-w-[48%] object-contain shrink-0 block`}
      />

      <span className="h-4 sm:h-5 w-px bg-red-300 shrink-0" aria-hidden="true" />

      {/* Proportionally Equal Crimson-Red English Logo */}
      <span
        className={`${enTextClass} font-extrabold tracking-[0.03em] text-[#c81922] leading-none font-editorial uppercase whitespace-nowrap shrink-0 flex items-center`}
      >
        GOLPOKAR
      </span>
    </div>
  );
}
