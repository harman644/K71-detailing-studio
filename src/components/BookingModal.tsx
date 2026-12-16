import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, X } from 'lucide-react';
import {
  BRAND,
  SERVICES,
  buildBookingWhatsAppMessage,
  buildBookingWhatsAppUrl,
  type BookingFormValues,
} from '../data/studioData';
import { BrandAccentRule, WhatsAppIcon } from './BrandIcons';

interface BookingModalProps {
  open: boolean;
  initialService?: string;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'GENERAL ENQUIRY / CONSULTATION',
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingModal({ open, initialService, onClose }: BookingModalProps) {
  const firstInputRef = useRef<HTMLInputElement>(null);
  const [values, setValues] = useState<BookingFormValues>({
    name: '',
    phone: '',
    vehicleModel: '',
    vehicleType: 'Car',
    service: SERVICES[0].title,
    preferredDate: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const minDate = useMemo(() => getTodayIso(), []);

  useEffect(() => {
    if (!open) return;
    setSubmitted(false);
    setErrors({});
    setCopied(false);
    setValues((prev) => ({
      ...prev,
      service:
        initialService && SERVICE_OPTIONS.includes(initialService)
          ? initialService
          : prev.service || SERVICES[0].title,
    }));

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 60);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, initialService, onClose]);

  if (!open) return null;

  const whatsappUrl = buildBookingWhatsAppUrl(values);
  const previewMessage = buildBookingWhatsAppMessage(values);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BookingFormValues, string>> = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digits = values.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (values.vehicleModel.trim().length < 2) {
      nextErrors.vehicleModel = 'Please enter your vehicle brand and model.';
    }
    if (!values.service) {
      nextErrors.service = 'Please choose a service.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);

    // Trigger external navigation using a real anchor element (no window.open)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass =
    'mt-2 h-11 w-full rounded-sm border bg-[#08090B] px-3.5 text-sm text-[#F5F5F3] placeholder:text-[#6E747B] transition-colors focus:border-[#00D6E8] focus:outline-none';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090B]/86 p-4 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="surface-brushed-metal relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[#C7C9CC]/24 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.85)] sm:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking form"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C7C9CC]/20 text-[#C7C9CC] transition-colors hover:border-[#00D6E8] hover:text-[#F5F5F3] cursor-pointer sm:right-6 sm:top-6"
        >
          <X className="h-4.5 w-4.5" strokeWidth={1.6} />
        </button>

        <img
          src={BRAND.logoSrc}
          alt="K71 Detailing Studio"
          width={140}
          height={52}
          className="h-9 w-auto object-contain"
        />

        <h2
          id="booking-modal-title"
          className="mt-5 font-display text-2xl tracking-[0.06em] uppercase text-[#F5F5F3] sm:text-3xl"
        >
          Book Your Detailing
        </h2>
        <BrandAccentRule className="mt-4" />
        <p className="mt-4 text-sm leading-relaxed text-[#9BA0A6]">
          Share your vehicle details below to prepare a pre-filled WhatsApp enquiry for our Ropar
          studio ({BRAND.phoneDisplay}). Quotations and slot times are confirmed directly on
          WhatsApp.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#C7C9CC]"
                >
                  Customer Name <span className="text-[#EF1726]">*</span>
                </label>
                <input
                  ref={firstInputRef}
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={values.name}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  className={`${inputBaseClass} ${
                    errors.name ? 'border-[#EF1726]' : 'border-[#C7C9CC]/22'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-[#EF1726]" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#C7C9CC]"
                >
                  Phone Number <span className="text-[#EF1726]">*</span>
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="10-digit mobile number"
                  value={values.phone}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, phone: e.target.value }));
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  className={`${inputBaseClass} tabular-nums ${
                    errors.phone ? 'border-[#EF1726]' : 'border-[#C7C9CC]/22'
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-[#EF1726]" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-vehicle"
                  className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#C7C9CC]"
                >
                  Vehicle Brand &amp; Model <span className="text-[#EF1726]">*</span>
                </label>
                <input
                  id="booking-vehicle"
                  type="text"
                  placeholder="e.g. Toyota Fortuner, Scorpio-N"
                  value={values.vehicleModel}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, vehicleModel: e.target.value }));
                    if (errors.vehicleModel)
                      setErrors((prev) => ({ ...prev, vehicleModel: undefined }));
                  }}
                  className={`${inputBaseClass} ${
                    errors.vehicleModel ? 'border-[#EF1726]' : 'border-[#C7C9CC]/22'
                  }`}
                />
                {errors.vehicleModel && (
                  <p className="mt-1.5 text-xs text-[#EF1726]" role="alert">
                    {errors.vehicleModel}
                  </p>
                )}
              </div>

              <div>
                <span className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#C7C9CC]">
                  Vehicle Type <span className="text-[#EF1726]">*</span>
                </span>
                <div
                  role="radiogroup"
                  aria-label="Vehicle Type"
                  className="mt-2 grid h-11 grid-cols-2 gap-1 rounded-sm border border-[#C7C9CC]/22 bg-[#08090B] p-1"
                >
                  {(['Car', 'Bike'] as const).map((type) => {
                    const selected = values.vehicleType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setValues((prev) => ({ ...prev, vehicleType: type }))}
                        className={`rounded-sm text-xs font-medium tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#25282B] text-[#00D6E8]'
                            : 'text-[#9BA0A6] hover:text-[#F5F5F3]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#C7C9CC]"
                >
                  Interested Service <span className="text-[#EF1726]">*</span>
                </label>
                <select
                  id="booking-service"
                  value={values.service}
                  onChange={(e) => setValues((prev) => ({ ...prev, service: e.target.value }))}
                  className={`${inputBaseClass} border-[#C7C9CC]/22 cursor-pointer`}
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#101112] text-[#F5F5F3]">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#C7C9CC]"
                >
                  Preferred Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={minDate}
                  value={values.preferredDate}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, preferredDate: e.target.value }))
                  }
                  className={`${inputBaseClass} border-[#C7C9CC]/22`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-message"
                className="block text-[11px] font-medium tracking-[0.18em] uppercase text-[#C7C9CC]"
              >
                Additional Message
              </label>
              <textarea
                id="booking-message"
                rows={3}
                placeholder="Vehicle colour, paint condition, or any specific questions..."
                value={values.message}
                onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                className="mt-2 w-full rounded-sm border border-[#C7C9CC]/22 bg-[#08090B] p-3.5 text-sm text-[#F5F5F3] placeholder:text-[#6E747B] transition-colors focus:border-[#00D6E8] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-[#C7C9CC]/14 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#9BA0A6]">
                No instant booking charge. Opens WhatsApp with your details pre-filled.
              </p>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2.5 rounded-sm bg-[#00D6E8] px-7 text-xs font-semibold tracking-[0.16em] uppercase text-[#08090B] transition-colors hover:bg-[#F5F5F3] cursor-pointer whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Send via WhatsApp</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-7 space-y-5">
            <div className="rounded-sm border border-[#00D6E8]/40 bg-[#08090B] p-5">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#00D6E8]">
                Ready to Send on WhatsApp
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#C7C9CC]">
                Your appointment is not confirmed yet. Tap the button below if WhatsApp did not
                open automatically, and send the message so our team can share your quotation and
                confirm availability.
              </p>
              <pre className="mt-4 whitespace-pre-wrap rounded-sm border border-[#C7C9CC]/14 bg-[#101112] p-4 font-sans text-xs leading-relaxed text-[#C7C9CC]">
                {previewMessage}
              </pre>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[#C7C9CC]/24 px-4 text-xs font-medium tracking-[0.14em] uppercase text-[#C7C9CC] transition-colors hover:border-[#F5F5F3] hover:text-[#F5F5F3] cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>Edit Details</span>
              </button>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[#C7C9CC]/24 px-4 text-xs font-medium tracking-[0.14em] uppercase text-[#F5F5F3] transition-colors hover:border-[#00D6E8] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#00D6E8]" strokeWidth={1.8} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#00D6E8]" strokeWidth={1.6} />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[#00D6E8] px-6 text-xs font-semibold tracking-[0.15em] uppercase text-[#08090B] transition-colors hover:bg-[#F5F5F3] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Open WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
