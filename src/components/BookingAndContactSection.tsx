import { useState, useEffect, FormEvent } from 'react';
import {
  Phone,
  MessageCircle,
  Calendar,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Clock,
} from 'lucide-react';
import {
  BRAND_NAME,
  PHONE_DISPLAY,
  SERVICES,
  TEL_LINK,
  WHATSAPP_BASE_URL,
} from '../data/garageData';

interface BookingAndContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface BookingFormState {
  customerName: string;
  phoneNumber: string;
  carModel: string;
  requiredService: string;
  preferredDate: string;
  additionalMessage: string;
}

interface FormErrors {
  customerName?: string;
  phoneNumber?: string;
  carModel?: string;
  requiredService?: string;
  preferredDate?: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingAndContactSection({
  selectedService,
  onServiceChange,
}: BookingAndContactSectionProps) {
  const minDate = getTodayIsoDate();

  const [formState, setFormState] = useState<BookingFormState>({
    customerName: '',
    phoneNumber: '',
    carModel: '',
    requiredService: selectedService || SERVICES[0].title,
    preferredDate: minDate,
    additionalMessage: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<BookingFormState | null>(null);

  useEffect(() => {
    if (selectedService) {
      setFormState((prev) => ({ ...prev, requiredService: selectedService }));
      setSubmittedRef(null);
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formState.customerName.trim() || formState.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = formState.phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phoneNumber = 'Enter a valid 10-digit phone number.';
    }

    if (!formState.carModel.trim() || formState.carModel.trim().length < 2) {
      nextErrors.carModel = 'Please enter your car brand and model (e.g., Hyundai Creta).';
    }

    if (!formState.requiredService) {
      nextErrors.requiredService = 'Please select the required service.';
    }

    if (!formState.preferredDate || formState.preferredDate < minDate) {
      nextErrors.preferredDate = 'Choose today or an upcoming preferred date.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const refNumber = `APX-${String(Math.floor(100000 + Math.random() * 900000))}`;
    setSubmittedData({ ...formState });
    setSubmittedRef(refNumber);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setSubmittedData(null);
    setFormState({
      customerName: '',
      phoneNumber: '',
      carModel: '',
      requiredService: selectedService || SERVICES[0].title,
      preferredDate: minDate,
      additionalMessage: '',
    });
    setErrors({});
  };

  const buildWhatsAppBookingLink = (data: BookingFormState) => {
    const message = [
      `Hello ${BRAND_NAME}, I would like to book a service:`,
      `Name: ${data.customerName}`,
      `Phone: ${data.phoneNumber}`,
      `Vehicle: ${data.carModel}`,
      `Service: ${data.requiredService}`,
      `Preferred Date: ${data.preferredDate}`,
      data.additionalMessage ? `Notes: ${data.additionalMessage}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section
      id="booking"
      className="bg-[#0B0C0E] text-white py-20 lg:py-28 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Appointment Booking Form */}
          <div className="lg:col-span-7 bg-[#131519] border border-white/10 rounded-xl p-6 sm:p-8 lg:p-10">
            <div className="mb-8">
              <p className="text-xs font-semibold text-[#FF7A33] tracking-wide mb-2">
                Schedule Your Visit
              </p>
              <h2
                className="font-display font-bold tracking-tight text-white leading-[1.15]"
                style={{ fontSize: 'clamp(1.625rem, 2.8vw, 2.25rem)', textWrap: 'balance' }}
              >
                Book a Car Service Appointment
              </h2>
              <p className="mt-2.5 text-sm text-neutral-300 leading-relaxed">
                Complete the form below to submit a sample service booking request with instant
                validation.
              </p>
            </div>

            {submittedRef && submittedData ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-6 space-y-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      Sample Booking Request Received
                    </h3>
                    <p className="text-sm text-neutral-200 mt-1">
                      Reference{' '}
                      <span className="font-mono text-emerald-300 tabular-nums">
                        {submittedRef}
                      </span>{' '}
                      has been prepared for {submittedData.customerName}.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10 text-sm">
                  <div>
                    <dt className="text-xs text-neutral-400">Vehicle</dt>
                    <dd className="font-medium text-white mt-0.5">{submittedData.carModel}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-neutral-400">Service Selected</dt>
                    <dd className="font-medium text-white mt-0.5">
                      {submittedData.requiredService}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-neutral-400">Preferred Date</dt>
                    <dd className="font-mono text-white mt-0.5 tabular-nums">
                      {submittedData.preferredDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-neutral-400">Contact Phone</dt>
                    <dd className="font-mono text-white mt-0.5 tabular-nums">
                      {submittedData.phoneNumber}
                    </dd>
                  </div>
                </dl>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppBookingLink(submittedData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0A0B0D] bg-[#25D366] hover:bg-[#2EE372] rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 text-sm font-medium text-white border border-white/20 hover:bg-white/10 rounded-md transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="customerName"
                      className="block text-xs font-semibold text-neutral-200 mb-2"
                    >
                      Customer Name <span className="text-[#FF6A1A]">*</span>
                    </label>
                    <input
                      id="customerName"
                      name="customerName"
                      type="text"
                      required
                      value={formState.customerName}
                      onChange={(e) => {
                        setFormState((prev) => ({ ...prev, customerName: e.target.value }));
                        if (errors.customerName) {
                          setErrors((prev) => ({ ...prev, customerName: undefined }));
                        }
                      }}
                      placeholder="e.g. Rohan Verma"
                      aria-invalid={Boolean(errors.customerName)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] text-white placeholder:text-neutral-500 rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF5C0A] ${
                        errors.customerName ? 'border-red-500' : 'border-white/15'
                      }`}
                    />
                    {errors.customerName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.customerName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phoneNumber"
                      className="block text-xs font-semibold text-neutral-200 mb-2"
                    >
                      Phone Number <span className="text-[#FF6A1A]">*</span>
                    </label>
                    <input
                      id="phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      required
                      value={formState.phoneNumber}
                      onChange={(e) => {
                        setFormState((prev) => ({ ...prev, phoneNumber: e.target.value }));
                        if (errors.phoneNumber) {
                          setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
                        }
                      }}
                      placeholder="e.g. 9876543210"
                      aria-invalid={Boolean(errors.phoneNumber)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] text-white placeholder:text-neutral-500 rounded-md border font-mono tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF5C0A] ${
                        errors.phoneNumber ? 'border-red-500' : 'border-white/15'
                      }`}
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phoneNumber}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="carModel"
                      className="block text-xs font-semibold text-neutral-200 mb-2"
                    >
                      Car Brand and Model <span className="text-[#FF6A1A]">*</span>
                    </label>
                    <input
                      id="carModel"
                      name="carModel"
                      type="text"
                      required
                      value={formState.carModel}
                      onChange={(e) => {
                        setFormState((prev) => ({ ...prev, carModel: e.target.value }));
                        if (errors.carModel) {
                          setErrors((prev) => ({ ...prev, carModel: undefined }));
                        }
                      }}
                      placeholder="e.g. Honda City ZX"
                      aria-invalid={Boolean(errors.carModel)}
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] text-white placeholder:text-neutral-500 rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF5C0A] ${
                        errors.carModel ? 'border-red-500' : 'border-white/15'
                      }`}
                    />
                    {errors.carModel && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.carModel}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block text-xs font-semibold text-neutral-200 mb-2"
                    >
                      Preferred Date <span className="text-[#FF6A1A]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        min={minDate}
                        required
                        value={formState.preferredDate}
                        onChange={(e) => {
                          setFormState((prev) => ({ ...prev, preferredDate: e.target.value }));
                          if (errors.preferredDate) {
                            setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredDate)}
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] text-white rounded-md border font-mono tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF5C0A] ${
                          errors.preferredDate ? 'border-red-500' : 'border-white/15'
                        }`}
                      />
                    </div>
                    {errors.preferredDate && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.preferredDate}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="requiredService"
                    className="block text-xs font-semibold text-neutral-200 mb-2"
                  >
                    Required Service <span className="text-[#FF6A1A]">*</span>
                  </label>
                  <select
                    id="requiredService"
                    name="requiredService"
                    required
                    value={formState.requiredService}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormState((prev) => ({ ...prev, requiredService: val }));
                      onServiceChange(val);
                      if (errors.requiredService) {
                        setErrors((prev) => ({ ...prev, requiredService: undefined }));
                      }
                    }}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] text-white rounded-md border border-white/15 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF5C0A]"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.index}. {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="additionalMessage"
                    className="block text-xs font-semibold text-neutral-200 mb-2"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="additionalMessage"
                    name="additionalMessage"
                    rows={3}
                    value={formState.additionalMessage}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, additionalMessage: e.target.value }))
                    }
                    placeholder="Share any symptoms, warning lights, or preferred drop-off window..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0B0C0E] text-white placeholder:text-neutral-500 rounded-md border border-white/15 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF5C0A] resize-y"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#0A0B0D] bg-[#FF5C0A] hover:bg-[#FF7028] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#131519]"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>Confirm Appointment Request</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Contact Section */}
          <div id="contact" className="lg:col-span-5 space-y-6">
            <div className="bg-[#131519] border border-white/10 rounded-xl p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#FF7A33] tracking-wide mb-2">
                Direct Contact
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white mb-3">
                Speak Directly With Service Desk
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed mb-7">
                Need quick guidance on warning lights, routine servicing intervals, or same-day bay
                availability? Reach out via phone call or WhatsApp.
              </p>

              <div className="p-5 rounded-lg bg-[#0B0C0E] border border-white/10 mb-6">
                <p className="text-xs text-neutral-400 mb-1">Service Desk Phone</p>
                <a
                  href={TEL_LINK}
                  className="font-mono text-2xl sm:text-3xl font-bold text-white hover:text-[#FF7A33] transition-colors tabular-nums tracking-tight block"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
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
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="mt-7 pt-6 border-t border-white/10 space-y-3 text-xs text-neutral-400">
                <div className="flex items-center gap-2.5 text-neutral-300">
                  <Clock className="w-4 h-4 text-[#FF6A1A] shrink-0" aria-hidden="true" />
                  <span>Sample Workshop Hours: Mon – Sat · 09:00 AM – 07:00 PM</span>
                </div>
                <p className="leading-relaxed">
                  Note: {BRAND_NAME} is an illustrative demo website created to showcase automotive
                  service center web design. No real-world physical garage address is claimed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
