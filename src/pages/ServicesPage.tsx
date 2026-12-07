import { useState } from 'react';
import {
  Wrench,
  Cpu,
  Snowflake,
  Disc,
  Droplet,
  Paintbrush,
  BatteryCharging,
  Gauge,
  ArrowRight,
  Check,
} from 'lucide-react';
import { PageRoute, SERVICES, ServiceCategory, ServiceItem } from '../data/garageData';
import { PageBanner } from '../components/PageBanner';

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectService: (serviceTitle: string) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'All',
  'Maintenance',
  'Diagnostics & Repair',
  'Body & Tyres',
];

function renderServiceIcon(iconName: ServiceItem['iconName']) {
  const iconClass = 'w-5 h-5 text-[#FF5C0A]';
  switch (iconName) {
    case 'wrench':
      return <Wrench className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'snowflake':
      return <Snowflake className={iconClass} aria-hidden="true" />;
    case 'disc':
      return <Disc className={iconClass} aria-hidden="true" />;
    case 'droplet':
      return <Droplet className={iconClass} aria-hidden="true" />;
    case 'paintbrush':
      return <Paintbrush className={iconClass} aria-hidden="true" />;
    case 'battery':
      return <BatteryCharging className={iconClass} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesPage({ onNavigate, onSelectService }: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <>
      <PageBanner
        kicker="Our Services · 8 Core Automotive Disciplines"
        title="Complete Mechanical, Climate, Electrical & Body Care"
        subtitle="Filter by service category, inspect what each bay check covers, and proceed straight to booking with your chosen service pre-selected."
        currentLabel="Services"
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F6F8] text-[#0E1013] py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <p className="text-sm text-neutral-600">
              Showing{' '}
              <span className="font-mono font-semibold text-[#0E1013] tabular-nums">
                {filteredServices.length}
              </span>{' '}
              {filteredServices.length === 1 ? 'service' : 'services'}
            </p>

            <div
              role="group"
              aria-label="Filter services by category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-200/80 rounded-lg self-start sm:self-auto"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C0A] ${
                      isActive
                        ? 'bg-[#0E1013] text-white'
                        : 'text-neutral-700 hover:text-[#0E1013] hover:bg-white/60'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detailed 2-Column Service Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#0E1013] flex items-center justify-center shrink-0">
                        {renderServiceIcon(service.iconName)}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-neutral-500">{service.category}</p>
                        <h2 className="font-display text-xl font-bold text-[#0E1013] tracking-tight mt-0.5">
                          {service.title}
                        </h2>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-neutral-400 tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <div className="border-t border-neutral-100 pt-4 mb-6">
                    <p className="text-xs font-semibold text-[#0E1013] mb-3">
                      What&apos;s Included
                    </p>
                    <ul className="space-y-2">
                      {service.includedChecks.map((check) => (
                        <li key={check} className="flex items-start gap-2.5 text-sm text-neutral-600">
                          <Check
                            className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{check}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-neutral-500">
                    <span className="font-semibold text-[#0E1013]">Recommended for:</span>{' '}
                    {service.idealFor}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0A0B0D] bg-[#FF5C0A] hover:bg-[#FF7028] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Book Service</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
