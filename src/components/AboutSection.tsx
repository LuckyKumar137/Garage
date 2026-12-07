import { ArrowUpRight } from 'lucide-react';
import { BRAND_NAME, BRAND_TAGLINE, IMAGES } from '../data/garageData';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  onExploreServices: () => void;
  ctaLabel?: string;
}

const CORE_PILLARS = [
  { label: 'Service Scope', value: 'Multi-Brand Mechanical & Climate Care' },
  { label: 'Inspection Standard', value: 'Digital Diagnostics & Itemized Estimates' },
  { label: 'Workflow Focus', value: 'On-Schedule Turnaround & Clear Updates' },
];

export function AboutSection({
  onExploreServices,
  ctaLabel = 'Explore Our 8 Core Services',
}: AboutSectionProps) {
  return (
    <section id="about" className="bg-white text-[#0E1013] py-20 lg:py-28 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#C2410C] tracking-wide mb-3">
                About {BRAND_NAME} · {BRAND_TAGLINE}
              </p>

              <h2
                className="font-display font-bold tracking-tight text-[#0E1013] leading-[1.15] mb-6"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
              >
                Built Around Precision Maintenance and Honest Service.
              </h2>

              <div className="space-y-4 text-base text-neutral-600 leading-relaxed max-w-[65ch]">
                <p>
                  <strong className="font-semibold text-[#0E1013]">{BRAND_NAME}</strong> is a
                  demonstration automotive service center brand created to showcase how modern
                  workshops can present technical expertise, clear pricing workflows, and effortless
                  online appointment booking.
                </p>
                <p>
                  Every touchpoint is structured around what car owners value most: accurate fault
                  diagnosis, dependable OEM-grade spare parts, clean workshop bays, and transparent
                  communication from initial inspection through final vehicle handover.
                </p>
              </div>

              {/* Clean Hairline Spec List */}
              <div className="mt-8 border-t border-neutral-200 divide-y divide-neutral-200">
                {CORE_PILLARS.map((item) => (
                  <div
                    key={item.label}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                  >
                    <span className="text-xs font-medium text-neutral-500">{item.label}</span>
                    <span className="text-sm font-semibold text-[#0E1013]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <div className="p-4 rounded-lg border border-neutral-200 bg-[#F7F8FA]">
                <p className="text-xs text-neutral-600 leading-relaxed">
                  <strong className="font-semibold text-[#0E1013]">Demonstration Profile:</strong>{' '}
                  {BRAND_NAME} is a fictional automotive garage concept designed to showcase website
                  craftsmanship for car service centers. No real-world physical address, business
                  history, or third-party certifications are claimed.
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E1013] hover:text-[#C2410C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C0A] rounded-sm"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FF5C0A]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Photography Column */}
          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[380px] rounded-xl overflow-hidden border border-neutral-200 bg-[#141619]">
              <ResilientImage
                src={IMAGES.aboutGarage}
                alt="Clean modern automotive service center interior with hydraulic lift and organized dark tool cabinets"
                fallbackLabel="Apex AutoCare Service Interior"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 text-white">
                <div>
                  <p className="font-display text-sm font-semibold">Modern Multi-Bay Workshop</p>
                  <p className="text-xs text-neutral-300">
                    Organized tooling, hydraulic lifts, and diagnostic stations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
