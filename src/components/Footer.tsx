import { Phone, MessageCircle } from 'lucide-react';
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  PHONE_DISPLAY,
  PageRoute,
  SERVICES,
  TEL_LINK,
  WHATSAPP_BASE_URL,
} from '../data/garageData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onSelectService: (serviceTitle: string) => void;
}

const PAGE_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about' },
  { label: 'Our Services', route: '/services' },
  { label: 'Work Gallery', route: '/gallery' },
  { label: 'Book a Service', route: '/booking' },
  { label: 'Contact Us', route: '/contact' },
];

export function Footer({ onNavigate, onSelectService }: FooterProps) {
  return (
    <footer className="bg-[#07080A] text-neutral-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-display text-xl font-bold tracking-tight text-white inline-block"
            >
              {BRAND_NAME}
            </a>
            <p className="text-sm font-medium text-[#FF7A33]">{BRAND_TAGLINE}</p>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              A multi-page demonstration website showcasing modern automotive workshop branding,
              structured service discovery, and online appointment booking.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={TEL_LINK}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#FF7A33] transition-colors font-mono tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#FF5C0A]" aria-hidden="true" />
                <span>{PHONE_DISPLAY}</span>
              </a>
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#25D366] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Pages</h3>
            <ul className="space-y-2.5 text-sm">
              {PAGE_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={link.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.route);
                    }}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services List */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Our Services</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Demo Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-neutral-500">
          <p>&copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
          <p>
            Sample Demonstration Website — Fictional automotive service brand created to showcase
            digital agency web development capabilities.
          </p>
        </div>
      </div>
    </footer>
  );
}
