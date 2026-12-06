import { Globe, MapPin, Phone } from 'lucide-react';
import { type Language, PUBLISHER_INFO } from '../data/catalog';
import { DualLogo } from './DualLogo';

interface FooterSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function FooterSection({ lang, onChangeLang }: FooterSectionProps) {
  const isBn = lang === 'bn';

  return (
    <footer className="relative bg-zinc-950/95 text-zinc-200 border-t border-amber-400/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-zinc-800">
          {/* Brand & Dual Logos */}
          <div className="md:col-span-2 lg:col-span-5 space-y-4">
            <div className="w-fit max-w-full inline-flex items-center px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#fffdf7] border border-amber-300/60">
              <DualLogo size="md" />
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed max-w-md">
              {isBn
                ? 'বাংলা ও ইংরেজি ভাষায় গল্প, উপন্যাস, কবিতা ও গবেষণা গ্রন্থের বিশ্বস্ত প্রকাশনা প্রতিষ্ঠান। দেশের যেকোনো প্রান্তে মুদ্রিত বই এবং বিশ্বব্যাপী ডিজিটাল PDF সংগ্রহের সুবিধা।'
                : 'Independent Dhaka publishing house dedicated to contemporary Bengali fiction, poetry, essays, and research—delivering printed editions nationwide and instant PDF editions worldwide.'}
            </p>
          </div>

          {/* Office Address & Payment Contact */}
          <div className="md:col-span-1 lg:col-span-4 space-y-3 text-sm">
            <p className="text-xs font-semibold text-amber-300 tracking-wide">
              {isBn ? 'অফিস ও পেমেন্ট তথ্য' : 'Office & Payment Contact'}
            </p>
            <div className="flex items-start gap-2.5 text-zinc-200">
              <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{isBn ? PUBLISHER_INFO.addressBn : PUBLISHER_INFO.address}</span>
            </div>
            <div className="flex items-center gap-2.5 text-zinc-200">
              <Phone className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">
                {PUBLISHER_INFO.phone} ({isBn ? 'বিকাশ ও নগদ' : 'bKash & Nagad'})
              </span>
            </div>
            <div className="flex items-start gap-2.5 text-zinc-200">
              <Globe className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
              <a
                href={PUBLISHER_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-amber-300 transition-colors break-words"
              >
                facebook.com/golpokarbangla · {PUBLISHER_INFO.website}
              </a>
            </div>
          </div>

          {/* Quick Links & Pricing */}
          <div className="md:col-span-1 lg:col-span-3 space-y-3 text-sm">
            <p className="text-xs font-semibold text-amber-300 tracking-wide">
              {isBn ? 'মূল্য তালিকা ও ভাষা' : 'Editions & Language'}
            </p>
            <ul className="space-y-1.5 text-xs text-zinc-300 tabular-nums">
              <li>{isBn ? 'বাংলা PDF: ৫০ টাকা / বই' : 'Bangla PDF: ৳50 BDT / book'}</li>
              <li>{isBn ? 'আন্তর্জাতিক PDF: $1.00 USD' : 'International PDF: $1.00 USD'}</li>
              <li>{isBn ? 'মুদ্রিত বই: ১৫০ টাকা / বই' : 'Printed Book: ৳150 BDT / copy'}</li>
            </ul>
            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onChangeLang('bn')}
                className={`px-3 py-1.5 text-xs font-semibold rounded border cursor-pointer ${
                  isBn
                    ? 'border-[#c81922] bg-[#c81922] text-white'
                    : 'border-zinc-700 text-zinc-300 hover:border-zinc-500'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded border cursor-pointer ${
                  !isBn
                    ? 'border-[#c81922] bg-[#c81922] text-white'
                    : 'border-zinc-700 text-zinc-300 hover:border-zinc-500'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + @DGL IT Attribution */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs text-zinc-400 text-center sm:text-left">
          <p>
            © 2027 Golpokar | গল্পকার প্রকাশনা ·{' '}
            {isBn ? PUBLISHER_INFO.addressBn : PUBLISHER_INFO.address}
          </p>
          <p className="text-zinc-300">
            All Rights Reserved.{' '}
            <a
              href="https://www.digitalgrowerltd.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4"
            >
              @DGL IT
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
