import { Award, PackageCheck, ReceiptText, ScanLine, Users, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_US, WhyChooseUsItem } from '../data/garageData';

function renderPillarIcon(iconName: WhyChooseUsItem['iconName']) {
  const iconClass = 'w-5 h-5 text-[#FF6A1A]';
  switch (iconName) {
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'package':
      return <PackageCheck className={iconClass} aria-hidden="true" />;
    case 'receipt':
      return <ReceiptText className={iconClass} aria-hidden="true" />;
    case 'scan':
      return <ScanLine className={iconClass} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
  }
}

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="bg-[#0E1013] text-white py-20 lg:py-28 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold text-[#FF7A33] tracking-wide mb-2.5">
            Why Choose Us
          </p>
          <h2
            className="font-display font-bold tracking-tight text-white leading-[1.15]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
          >
            Workshop Standards Designed for Long-Term Reliability
          </h2>
          <p className="mt-3 text-base text-neutral-300 leading-relaxed">
            Six practical commitments that anchor how every inspection, estimate, and repair is
            handled inside our service bays.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.index}
              className="rounded-xl border border-white/10 bg-[#15181C] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center">
                    {renderPillarIcon(item.iconName)}
                  </div>
                  <span className="font-mono text-xs text-neutral-500 tabular-nums">
                    {item.index}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white tracking-tight mb-2.5">
                  {item.title}
                </h3>

                <p className="text-sm text-neutral-300 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
