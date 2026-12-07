import { useState, useEffect } from 'react';
import { Expand, X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS, PageRoute } from '../data/garageData';
import { PageBanner } from '../components/PageBanner';
import { ResilientImage } from '../components/ResilientImage';

interface GalleryPageProps {
  onNavigate: (route: PageRoute) => void;
}

const BAY_CATEGORIES = [
  'All Bays',
  'Engine Diagnostics',
  'Brakes & Suspension',
  'Body & Refinishing',
  'Wheel Alignment',
];

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [activeCategory, setActiveCategory] = useState('All Bays');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All Bays'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const activeItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <>
      <PageBanner
        kicker="Our Work Gallery · Workshop Showcase"
        title="Inside Our Service Bays & Diagnostic Stations"
        subtitle="Inspect our workshop interiors, diagnostic equipment, brake inspection lifts, paint finishing bay, and laser wheel alignment setup."
        currentLabel="Gallery"
        onNavigate={onNavigate}
      />

      <section className="bg-white text-[#0E1013] py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div
              role="group"
              aria-label="Filter gallery by bay type"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-neutral-100 rounded-lg"
            >
              {BAY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category);
                      setSelectedIndex(null);
                    }}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0E1013] text-white'
                        : 'text-neutral-700 hover:text-[#0E1013] hover:bg-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/booking')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0A0B0D] bg-[#FF5C0A] hover:bg-[#FF7028] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <span>Schedule a Bay Visit</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="rounded-xl overflow-hidden border border-neutral-200 bg-white flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group relative aspect-[4/3] w-full overflow-hidden bg-[#141619] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C0A]"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                  />
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-md bg-black/65 border border-white/15 flex items-center justify-center text-white group-hover:bg-[#FF5C0A] group-hover:text-[#0A0B0D] group-hover:border-[#FF5C0A] transition-colors">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </div>
                </button>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-neutral-500 mb-2">
                      <span className="font-mono font-semibold text-[#C2410C]">{item.bay}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#0E1013] tracking-tight mb-2">
                      {item.title}
                    </h2>
                    <p className="text-sm text-neutral-600 leading-relaxed mb-4">{item.caption}</p>
                  </div>

                  <p className="pt-3 border-t border-neutral-100 text-xs text-neutral-500">
                    <strong className="font-semibold text-[#0E1013]">Bay Capability:</strong>{' '}
                    {item.technicalNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#121417] border border-white/15 rounded-xl overflow-hidden text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs text-neutral-300">
                <span className="font-mono text-[#FF7A33]">{activeItem.bay}</span>
                <span aria-hidden="true">·</span>
                <span>{activeItem.category}</span>
              </div>
              <button
                type="button"
                aria-label="Close gallery preview"
                onClick={() => setSelectedIndex(null)}
                className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[4/3] bg-black">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.alt}
                fallbackLabel={activeItem.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-white">
                  {activeItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 mt-1">{activeItem.caption}</p>
              </div>
              {filteredItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="w-10 h-10 rounded-md border border-white/15 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % filteredItems.length)}
                    className="w-10 h-10 rounded-md border border-white/15 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
