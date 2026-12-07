import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../data/garageData';
import { PageBanner } from '../components/PageBanner';
import { AboutSection } from '../components/AboutSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const SERVICE_WORKFLOW = [
  {
    step: '01',
    title: 'Vehicle Intake & Digital Check',
    description:
      'Every appointment starts with a structured walk-around, symptom review, and diagnostic scan to capture accurate baseline data.',
  },
  {
    step: '02',
    title: 'Itemized Estimate & Approval',
    description:
      'Clear parts and labor estimates are shared before work begins so owners stay fully informed without unexpected add-ons.',
  },
  {
    step: '03',
    title: 'Precision Repair & Quality Verification',
    description:
      'Following service completion, technicians execute a road and bay checklist prior to vehicle handover.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      <PageBanner
        kicker="About Apex AutoCare · Expert Care. Every Mile."
        title="An Automotive Brand Showcase Built on Craft and Clarity."
        subtitle="Apex AutoCare demonstrates how modern independent garages can communicate workmanship, clean facilities, and transparent vehicle care."
        currentLabel="About Us"
        onNavigate={onNavigate}
      />

      <AboutSection
        onExploreServices={() => onNavigate('/services')}
        ctaLabel="Explore All 8 Services"
      />

      <WhyChooseUsSection />

      {/* 3-Step Workshop Process */}
      <section className="bg-white text-[#0E1013] py-20 lg:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#C2410C] tracking-wide mb-2.5">
                How Every Visit Works
              </p>
              <h2
                className="font-display font-bold tracking-tight text-[#0E1013] leading-[1.15]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
              >
                Three-Stage Service Workflow
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/booking')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0A0B0D] bg-[#FF5C0A] hover:bg-[#FF7028] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>Book a Service</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICE_WORKFLOW.map((item) => (
              <div
                key={item.step}
                className="border border-neutral-200 bg-[#F7F8FA] rounded-xl p-6 sm:p-7"
              >
                <span className="font-mono text-sm font-semibold text-[#C2410C] tabular-nums block mb-3">
                  Step {item.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0E1013] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
