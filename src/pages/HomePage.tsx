import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import {
  GALLERY_ITEMS,
  PageRoute,
  PHONE_DISPLAY,
  SERVICES,
  TEL_LINK,
  WHATSAPP_BASE_URL,
} from '../data/garageData';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectService: (serviceTitle: string) => void;
}

export function HomePage({ onNavigate, onSelectService }: HomePageProps) {
  const featuredServices = SERVICES.slice(0, 4);
  const featuredGallery = GALLERY_ITEMS.slice(0, 2);

  return (
    <>
      <HeroSection onBookClick={() => onNavigate('/booking')} />

      <AboutSection onExploreServices={() => onNavigate('/about')} ctaLabel="Read Full About Us" />

      {/* Featured Services Preview */}
      <section className="bg-[#F5F6F8] text-[#0E1013] py-20 lg:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#C2410C] tracking-wide mb-2.5">
                Our Services · 8 Core Disciplines
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#0E1013] leading-[1.15]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
              >
                Featured Garage &amp; Diagnostic Services
              </h2>
              <p className="mt-3 text-base text-neutral-600 leading-relaxed">
                Explore our core mechanical, AC, brake, and maintenance bays—or open the full
                Services page for complete inspection checklists.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0E1013] hover:bg-[#1E2229] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>View All 8 Services</span>
              <ArrowRight className="w-4 h-4 text-[#FF5C0A]" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredServices.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-neutral-200 hover:border-neutral-400 rounded-xl p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-neutral-500 mb-3">
                    <span>{service.category}</span>
                    <span className="font-mono tabular-nums text-[#C2410C] font-medium">
                      {service.index}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0E1013] tracking-tight mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center justify-between w-full text-xs font-semibold text-[#0E1013] hover:text-[#C2410C] transition-colors cursor-pointer py-1"
                  >
                    <span>Book This Service</span>
                    <ArrowRight className="w-4 h-4 text-[#FF5C0A]" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUsSection />

      {/* Workshop Gallery Preview */}
      <section className="bg-white text-[#0E1013] py-20 lg:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#C2410C] tracking-wide mb-2.5">
                Our Work Gallery
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#0E1013] leading-[1.15]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
              >
                Inside Our Service &amp; Diagnostic Bays
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0E1013] border border-neutral-300 hover:border-[#0E1013] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4 text-[#FF5C0A]" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="group text-left rounded-xl overflow-hidden border border-neutral-200 bg-[#0E1013] cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
                  />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <div className="flex items-center gap-2 text-xs text-neutral-300 mb-1">
                      <span className="font-mono text-[#FF7A33]">{item.bay}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold">{item.title}</h3>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      {/* Conversion Strip */}
      <section className="bg-[#0B0C0E] text-white py-16 lg:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#FF7A33] tracking-wide mb-2">
              Ready When You Are
            </p>
            <h2
              className="font-display font-bold tracking-tight text-white leading-[1.15]"
              style={{ fontSize: 'clamp(1.625rem, 2.8vw, 2.25rem)', textWrap: 'balance' }}
            >
              Schedule a Bay Visit or Speak With Our Service Desk
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-neutral-300">
              Use the dedicated booking page for online requests, or reach us immediately at{' '}
              <span className="font-mono text-white tabular-nums">{PHONE_DISPLAY}</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/booking')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0A0B0D] bg-[#FF5C0A] hover:bg-[#FF7028] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Book a Service</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={TEL_LINK}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/20 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#FF6A1A]" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white border border-white/20 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
