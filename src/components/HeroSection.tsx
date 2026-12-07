import { Phone, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_NAME, BRAND_TAGLINE, IMAGES, TEL_LINK } from '../data/garageData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

const HERO_PILLARS = [
  { code: '01', label: 'Routine Maintenance', detail: 'Scheduled servicing & synthetic oil care' },
  { code: '02', label: 'Engine Diagnostics', detail: 'OBD-II fault scanning & repair' },
  { code: '03', label: 'Climate & Brakes', detail: 'AC cooling & hydraulic brake safety' },
  { code: '04', label: 'Body & Alignment', detail: 'Refinishing & laser wheel calibration' },
];

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative bg-[#0B0C0E] text-white overflow-hidden border-b border-white/10"
    >
      {/* Full-bleed Workshop Background */}
      <div className="relative min-h-[580px] lg:min-h-[680px] flex items-center">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.heroWorkshop}
            alt="Modern dark charcoal automotive workshop bay with a matte black sedan on a precision lift"
            loading="eager"
            fallbackLabel="Apex AutoCare Workshop Bay"
            className="w-full h-full object-cover object-center"
          />
          {/* Measured gradient scrim for WCAG AA+ text contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A0B0D]/95 via-[#0A0B0D]/75 to-[#0A0B0D]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-transparent to-[#0B0C0E]/40"
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#FF7A33] mb-5">
              <span>{BRAND_NAME}</span>
              <span aria-hidden="true" className="text-neutral-500">
                ·
              </span>
              <span className="text-neutral-200">{BRAND_TAGLINE}</span>
              <span aria-hidden="true" className="text-neutral-500">
                ·
              </span>
              <span className="text-neutral-400">Interactive Agency Demo</span>
            </div>

            <h1
              className="font-display font-bold tracking-tight text-white leading-[1.08] mb-6"
              style={{
                fontSize: 'clamp(2.25rem, 4.5vw, 4rem)',
                textWrap: 'balance',
              }}
            >
              Your Car Deserves Expert Care.
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl mb-9">
              From routine maintenance to advanced repairs, we keep your vehicle performing at its
              best.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0A0B0D] bg-[#FF5C0A] hover:bg-[#FF7028] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C0E]"
              >
                <span>Book a Service</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={TEL_LINK}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white border border-white/25 bg-white/5 hover:bg-white/10 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C0A]"
              >
                <Phone className="w-4 h-4 text-[#FF6A1A]" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width 4-Column Capability Strip Below Hero */}
      <div className="relative z-10 border-t border-white/10 bg-[#0F1114]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {HERO_PILLARS.map((item) => (
              <div key={item.code} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <div className="flex items-baseline gap-2.5 mb-1">
                  <span className="font-mono text-xs font-medium text-[#FF6A1A] tabular-nums">
                    {item.code}
                  </span>
                  <h2 className="font-display text-sm font-semibold text-white tracking-tight">
                    {item.label}
                  </h2>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
