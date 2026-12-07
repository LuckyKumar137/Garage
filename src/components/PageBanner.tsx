import { ChevronRight } from 'lucide-react';
import { PageRoute } from '../data/garageData';

interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
  currentLabel: string;
  onNavigate: (route: PageRoute) => void;
}

export function PageBanner({
  kicker,
  title,
  subtitle,
  currentLabel,
  onNavigate,
}: PageBannerProps) {
  return (
    <section className="bg-[#0B0C0E] text-white border-b border-white/10 py-14 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-400 mb-5">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C0A] rounded-sm"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-neutral-600" aria-hidden="true" />
          <span className="text-[#FF7A33] font-medium">{currentLabel}</span>
        </nav>

        <p className="text-xs font-semibold text-[#FF7A33] tracking-wide mb-2.5">{kicker}</p>
        <h1
          className="font-display font-bold tracking-tight text-white leading-[1.1] max-w-3xl"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', textWrap: 'balance' }}
        >
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
