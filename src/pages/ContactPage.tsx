import { useState, FormEvent } from 'react';
import {
  Phone,
  MessageCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
  ArrowRight,
} from 'lucide-react';
import {
  BRAND_NAME,
  PHONE_DISPLAY,
  PageRoute,
  TEL_LINK,
  WHATSAPP_BASE_URL,
} from '../data/garageData';
import { PageBanner } from '../components/PageBanner';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

interface InquiryErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: InquiryErrors = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!message.trim() || message.trim().length < 8) {
      nextErrors.message = 'Please enter a short message (at least 8 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <>
      <PageBanner
        kicker="Contact Apex AutoCare · Direct Service Desk"
        title="Speak Directly With Our Service Desk"
        subtitle="Call 7982880396, message on WhatsApp, or send a quick question regarding maintenance intervals and vehicle care."
        currentLabel="Contact"
        onNavigate={onNavigate}
      />

      <section className="bg-[#0B0C0E] text-white py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#131519] border border-white/10 rounded-xl p-6 sm:p-8">
                <p className="text-xs font-semibold text-[#FF7A33] tracking-wide mb-2">
                  Primary Contact
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white mb-3">
                  Phone &amp; WhatsApp Support
                </h2>
                <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                  Prefer speaking directly or sharing photos of a dashboard alert? Use the direct
                  call or WhatsApp options below.
                </p>

                <div className="p-5 rounded-lg bg-[#0B0C0E] border border-white/10 mb-6">
                  <p className="text-xs text-neutral-400 mb-1">Phone Number</p>
                  <a
                    href={TEL_LINK}
                    className="font-mono text-2xl sm:text-3xl font-bold text-white hover:text-[#FF7A33] transition-colors tabular-nums block"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>

                <div className="space-y-3">
                  <a
                    href={TEL_LINK}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0A0B0D] bg-[#FF5C0A] hover:bg-[#FF7028] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call Now ({PHONE_DISPLAY})</span>
                  </a>

                  <a
                    href={WHATSAPP_BASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D232A] hover:bg-[#252D36] border border-white/15 rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>

                <div className="mt-7 pt-6 border-t border-white/10 space-y-3 text-xs text-neutral-400">
                  <div className="flex items-center gap-2.5 text-neutral-300">
                    <Clock className="w-4 h-4 text-[#FF6A1A] shrink-0" aria-hidden="true" />
                    <span>Sample Workshop Hours: Mon – Sat · 09:00 AM – 07:00 PM</span>
                  </div>
                  <p className="leading-relaxed">
                    <strong className="text-neutral-200">Demo Disclaimer:</strong> {BRAND_NAME} is
                    a fictional showcase brand. No physical street address, operating history, or
                    real-world business certifications are claimed.
                  </p>
                </div>
              </div>
            </div>

            {/* General Inquiry Form */}
            <div className="lg:col-span-7 bg-[#131519] border border-white/10 rounded-xl p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-semibold text-[#FF7A33] tracking-wide mb-2">
                    General Inquiry
                  </p>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                    Send a Quick Message
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/booking')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7A33] hover:text-white transition-colors whitespace-nowrap cursor-pointer self-start sm:self-auto"
                >
                  <span>Need a service slot? Go to Booking</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        Sample Inquiry Prepared
                      </h3>
                      <p className="text-sm text-neutral-200 mt-1">
                        Thank you, {name}. In a live deployment, this inquiry is routed directly to
                        the workshop service desk.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
                        `Hello ${BRAND_NAME}, Inquiry from ${name} (${phone})${
                          vehicle ? ` regarding ${vehicle}` : ''
                        }: ${message}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0A0B0D] bg-[#25D366] hover:bg-[#2EE372] rounded-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setVehicle('');
                        setMessage('');
                      }}
                      className="px-5 py-2.5 text-sm font-medium text-white border border-white/20 hover:bg-white/10 rounded-md transition-colors cursor-pointer"
                    >
                      New Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contactName"
                        className="block text-xs font-semibold text-neutral-200 mb-2"
                      >
                        Your Name <span className="text-[#FF6A1A]">*</span>
                      </label>
                      <input
                        id="contactName"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="e.g. Arjun Kulkarni"
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] text-white placeholder:text-neutral-500 rounded-md border focus:outline-none focus:ring-2 focus:ring-[#FF5C0A] ${
                          errors.name ? 'border-red-500' : 'border-white/15'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contactPhone"
                        className="block text-xs font-semibold text-neutral-200 mb-2"
                      >
                        Phone Number <span className="text-[#FF6A1A]">*</span>
                      </label>
                      <input
                        id="contactPhone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="e.g. 9876543210"
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] text-white placeholder:text-neutral-500 rounded-md border font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#FF5C0A] ${
                          errors.phone ? 'border-red-500' : 'border-white/15'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contactVehicle"
                      className="block text-xs font-semibold text-neutral-200 mb-2"
                    >
                      Car Brand &amp; Model (Optional)
                    </label>
                    <input
                      id="contactVehicle"
                      type="text"
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      placeholder="e.g. Maruti Suzuki Baleno"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] text-white placeholder:text-neutral-500 rounded-md border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#FF5C0A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contactMessage"
                      className="block text-xs font-semibold text-neutral-200 mb-2"
                    >
                      Message <span className="text-[#FF6A1A]">*</span>
                    </label>
                    <textarea
                      id="contactMessage"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Ask about diagnostics, AC cooling checks, denting & painting, or routine maintenance..."
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] text-white placeholder:text-neutral-500 rounded-md border focus:outline-none focus:ring-2 focus:ring-[#FF5C0A] resize-y ${
                        errors.message ? 'border-red-500' : 'border-white/15'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#0A0B0D] bg-[#FF5C0A] hover:bg-[#FF7028] rounded-md transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
