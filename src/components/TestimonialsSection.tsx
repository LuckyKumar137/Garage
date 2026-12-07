import { SAMPLE_TESTIMONIALS } from '../data/garageData';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-[#F5F6F8] text-[#0E1013] py-20 lg:py-28 border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#C2410C] tracking-wide mb-2.5">
              Customer Testimonials · Sample Demo Content
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#0E1013] leading-[1.15]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              Illustrative Client Experiences
            </h2>
            <p className="mt-3 text-base text-neutral-600 leading-relaxed">
              The entries below are realistic sample testimonials demonstrating how customer
              feedback appears on a modern automotive service website.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-neutral-500 mb-4">
                  <span>Sample Review</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.service}</span>
                </div>

                <blockquote className="text-sm sm:text-base text-[#1A1D21] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-100">
                <p className="font-display text-sm font-bold text-[#0E1013]">{item.name}</p>
                <p className="text-xs text-neutral-500 mt-0.5">{item.vehicle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
