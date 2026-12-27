import {AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Info, Loader2, MessageCircle, Upload} from 'lucide-react';
import {useEffect, useState, type ChangeEvent, type FormEvent} from 'react';
import {useSearchParams} from 'react-router-dom';
import {siteConfig} from '../config/siteConfig';
import {buildBookingWhatsAppMessage, buildWhatsAppUrl} from '../utils/links';

type PurifierType = 'RO' | 'UV' | 'UF' | 'RO+UV' | 'Other';

interface FormValues {
  serviceCategory: string;
  purifierType: PurifierType;
  brandModel: string;
  issueDescription: string;
  locality: string;
  preferredDate: string;
  preferredTime: string;
  fullName: string;
  phone: string;
  photoName: string;
  website: string; // honeypot
}

type FieldErrors = Partial<Record<keyof FormValues, string>>;

interface SubmitOutcome {
  kind: 'live-success' | 'demo' | 'error';
  message: string;
  referenceId?: string;
}

const SERVICE_OPTIONS = siteConfig.services.map((s) => s.bookingLabel);
const PURIFIER_TYPES: PurifierType[] = ['RO', 'UV', 'UF', 'RO+UV', 'Other'];
const TIME_SLOTS = ['Morning (9 AM – 12 PM)', 'Afternoon (12 PM – 4 PM)', 'Evening (4 PM – 7 PM)', 'Flexible'];

const SERVICE_QUERY_MAP: Record<string, string> = Object.fromEntries(
  siteConfig.services.flatMap((s) => [
    [s.id, s.bookingLabel],
    [s.bookingLabel, s.bookingLabel],
    [s.title, s.bookingLabel],
  ])
);

function getTomorrowIso(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
}

export function BookingForm() {
  const [searchParams] = useSearchParams();
  const rawQuery = searchParams.get('service') || '';
  const symptomNote = searchParams.get('issue') || '';
  const resolvedService = SERVICE_QUERY_MAP[rawQuery] || SERVICE_OPTIONS[0];

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [backendMode, setBackendMode] = useState<'checking' | 'live' | 'demo'>('checking');
  const [submitting, setSubmitting] = useState(false);
  const [outcome, setOutcome] = useState<SubmitOutcome | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  const [values, setValues] = useState<FormValues>({
    serviceCategory: resolvedService,
    purifierType: 'RO',
    brandModel: '',
    issueDescription: symptomNote,
    locality: '',
    preferredDate: getTomorrowIso(),
    preferredTime: 'Morning (9 AM – 12 PM)',
    fullName: '',
    phone: '',
    photoName: '',
    website: '',
  });

  useEffect(() => {
    if (SERVICE_QUERY_MAP[rawQuery]) {
      setValues((prev) => ({
        ...prev,
        serviceCategory: SERVICE_QUERY_MAP[rawQuery],
        issueDescription: prev.issueDescription || symptomNote,
      }));
    }
  }, [rawQuery, symptomNote]);

  useEffect(() => {
    let active = true;
    fetch('/api/config/status')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('status failed'))))
      .then((data: {mode?: 'live' | 'demo'}) => {
        if (active) setBackendMode(data.mode === 'live' ? 'live' : 'demo');
      })
      .catch(() => {
        if (active) setBackendMode('demo');
      });
    return () => {
      active = false;
    };
  }, []);

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({...prev, [key]: value}));
    if (errors[key]) {
      setErrors((prev) => ({...prev, [key]: undefined}));
    }
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      updateField('photoName', '');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({...prev, photoName: 'Please choose an image smaller than 5 MB.'}));
      e.target.value = '';
      return;
    }
    setErrors((prev) => ({...prev, photoName: undefined}));
    updateField('photoName', file.name);
  };

  const validateStep = (targetStep: 1 | 2 | 3): boolean => {
    const next: FieldErrors = {};
    if (targetStep === 1) {
      if (!values.serviceCategory.trim()) next.serviceCategory = 'Please choose a service.';
      if (!values.purifierType) next.purifierType = 'Please select your purifier type.';
      if (values.issueDescription.trim().length < 5) {
        next.issueDescription = 'Briefly describe the symptom or request (at least 5 characters).';
      }
    }
    if (targetStep === 2) {
      if (values.locality.trim().length < 2) next.locality = 'Enter your city, locality, or pin code.';
      if (!values.preferredDate) next.preferredDate = 'Choose a preferred visit date.';
      if (!values.preferredTime) next.preferredTime = 'Choose a preferred time slot.';
    }
    if (targetStep === 3) {
      if (values.fullName.trim().length < 2) next.fullName = 'Please enter your name.';
      const phoneClean = values.phone.trim();
      if (phoneClean.length < 7 || !/^[+\d\s\-()]+$/.test(phoneClean)) {
        next.phone = 'Enter a valid mobile number so we can confirm availability.';
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNext = () => {
    if (step < 4 && validateStep(step as 1 | 2 | 3)) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) return;

    setSubmitting(true);
    setOutcome(null);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (data.ok) {
        setOutcome({
          kind: 'live-success',
          message: data.message,
          referenceId: data.referenceId,
        });
      } else if (data.demo) {
        setOutcome({
          kind: 'demo',
          message: data.message,
          referenceId: data.referenceId,
        });
      } else {
        setOutcome({
          kind: 'error',
          message: data.message || 'Unable to submit booking right now. Please continue on WhatsApp.',
        });
      }
    } catch {
      setOutcome({
        kind: 'error',
        message: 'Could not reach the booking server. Please send your request via WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    buildBookingWhatsAppMessage({
      serviceCategory: values.serviceCategory,
      purifierType: values.purifierType,
      brandModel: values.brandModel,
      locality: values.locality,
      preferredDate: values.preferredDate,
      preferredTime: values.preferredTime,
      fullName: values.fullName,
      phone: values.phone,
      issueDescription: values.issueDescription,
      photoName: values.photoName,
      referenceId: outcome?.referenceId,
    })
  );

  const inputClass =
    'w-full rounded-lg border border-[#c6dce6] bg-white px-3.5 py-3 text-[15px] text-[#082036] placeholder:text-[#7c97aa] transition-colors focus:border-[#0891b2] focus:outline-none dark:border-[#1f4566] dark:bg-[#051320] dark:text-white dark:placeholder:text-[#587996] dark:focus:border-[#22d3ee]';

  if (outcome && outcome.kind === 'live-success') {
    return (
      <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-7 sm:p-10 dark:border-teal-900/60 dark:bg-teal-950/30">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <div>
            <h2 className="text-2xl font-bold text-[#082036] dark:text-white">Booking Request Received</h2>
            {outcome.referenceId && (
              <p className="mt-1 tabular-nums text-sm font-semibold text-teal-800 dark:text-teal-300">
                Reference ID: {outcome.referenceId}
              </p>
            )}
            <p className="mt-3 text-[15px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">{outcome.message}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0f766e] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#115e59]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send Copy on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setOutcome(null);
                  setStep(1);
                }}
                className="inline-flex min-h-[46px] items-center rounded-lg border border-[#c6dce6] bg-white px-5 text-sm font-semibold text-[#082036] dark:border-[#1f4566] dark:bg-[#0d2740] dark:text-white"
              >
                Book Another Service
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#d6e6ed] bg-white p-6 sm:p-8 lg:p-10 dark:border-[#1a3b59] dark:bg-[#0d2740]">
      {backendMode === 'demo' && (
        <div
          role="status"
          className="mb-7 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Demo mode active:</strong> No live booking backend is connected yet (<code>BOOKING_WEBHOOK_URL</code>).
            You can complete all steps here and send your pre-filled enquiry directly on WhatsApp without losing any
            details.
          </p>
        </div>
      )}

      <ol aria-label="Booking progress" className="mb-8 grid grid-cols-4 gap-2 border-b border-[#d6e6ed] pb-5 dark:border-[#1a3b59]">
        {[
          {id: 1, label: 'Purifier'},
          {id: 2, label: 'Schedule'},
          {id: 3, label: 'Contact'},
          {id: 4, label: 'Review'},
        ].map((item) => {
          const active = step === item.id;
          const completed = step > item.id;
          return (
            <li key={item.id}>
              <div
                className={`mb-2 h-1 rounded-full transition-colors ${
                  completed || active ? 'bg-[#0891b2] dark:bg-[#22d3ee]' : 'bg-[#d6e6ed] dark:bg-[#1a3b59]'
                }`}
              />
              <span
                className={`text-xs font-semibold ${
                  active
                    ? 'text-[#082036] dark:text-white'
                    : completed
                      ? 'text-[#0891b2] dark:text-[#22d3ee]'
                      : 'text-[#5a748a] dark:text-[#84a4bc]'
                }`}
              >
                <span className="tabular-nums">{item.id}.</span> {item.label}
              </span>
            </li>
          );
        })}
      </ol>

      <form onSubmit={handleSubmit} noValidate>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="booking-website">Website</label>
          <input
            id="booking-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => updateField('website', e.target.value)}
          />
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <label htmlFor="serviceCategory" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                Required service *
              </label>
              <select
                id="serviceCategory"
                value={values.serviceCategory}
                onChange={(e) => updateField('serviceCategory', e.target.value)}
                className={inputClass}
              >
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.serviceCategory && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.serviceCategory}</p>}
            </div>

            <div>
              <span className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">Purifier type *</span>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {PURIFIER_TYPES.map((type) => {
                  const selected = values.purifierType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => updateField('purifierType', type)}
                      className={`min-h-[44px] rounded-lg border px-3 text-center text-sm font-semibold transition-colors ${
                        selected
                          ? 'border-[#0891b2] bg-[#f0f9fb] text-[#082036] dark:border-[#22d3ee] dark:bg-[#143857] dark:text-white'
                          : 'border-[#d6e6ed] text-[#3f586e] hover:bg-[#f2f8fa] dark:border-[#1f4566] dark:text-[#b0c8d9] dark:hover:bg-[#143554]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
              {errors.purifierType && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.purifierType}</p>}
            </div>

            <div>
              <label htmlFor="brandModel" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                Water purifier brand &amp; model (optional)
              </label>
              <input
                id="brandModel"
                type="text"
                placeholder="e.g., Wall-mounted RO+UV model name if known"
                value={values.brandModel}
                onChange={(e) => updateField('brandModel', e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="issueDescription" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                Problem description *
              </label>
              <textarea
                id="issueDescription"
                rows={4}
                placeholder="Example: Very slow drinking water output and reject pipe draining continuously."
                value={values.issueDescription}
                onChange={(e) => updateField('issueDescription', e.target.value)}
                className={inputClass}
              />
              {errors.issueDescription && (
                <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.issueDescription}</p>
              )}
            </div>

            <div>
              <label htmlFor="issuePhoto" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                Optional photo note (attach image directly in WhatsApp)
              </label>
              <label
                htmlFor="issuePhoto"
                className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-[#a6cad8] bg-[#f2f8fa] px-4 py-3 text-sm text-[#3f586e] transition-colors hover:border-[#0891b2] dark:border-[#234d70] dark:bg-[#051320] dark:text-[#b0c8d9]"
              >
                <Upload className="h-4 w-4 shrink-0 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                <span className="truncate">
                  {values.photoName ? `Selected: ${values.photoName}` : 'Choose a purifier or leak photo (max 5 MB)'}
                </span>
                <input
                  id="issuePhoto"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="sr-only"
                />
              </label>
              <p className="mt-1.5 text-xs text-[#5a748a] dark:text-[#84a4bc]">
                Photos are not uploaded to a server in this demo setup — selecting a photo adds its filename note so you
                can attach it easily inside WhatsApp chat.
              </p>
              {errors.photoName && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.photoName}</p>}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <label htmlFor="locality" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                City, locality or pin code *
              </label>
              <input
                id="locality"
                type="text"
                placeholder="Enter your city, neighbourhood, and pin code"
                value={values.locality}
                onChange={(e) => updateField('locality', e.target.value)}
                className={inputClass}
              />
              {errors.locality && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.locality}</p>}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="preferredDate" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                  Preferred date *
                </label>
                <input
                  id="preferredDate"
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={values.preferredDate}
                  onChange={(e) => updateField('preferredDate', e.target.value)}
                  className={`${inputClass} tabular-nums`}
                />
                {errors.preferredDate && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.preferredDate}</p>}
              </div>

              <div>
                <label htmlFor="preferredTime" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                  Preferred time window *
                </label>
                <select
                  id="preferredTime"
                  value={values.preferredTime}
                  onChange={(e) => updateField('preferredTime', e.target.value)}
                  className={inputClass}
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.preferredTime && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.preferredTime}</p>}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div>
              <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                Customer name *
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                placeholder="Full name"
                value={values.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                className={inputClass}
              />
              {errors.fullName && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                Mobile number *
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 00000 00000"
                value={values.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                className={`${inputClass} tabular-nums`}
              />
              {errors.phone && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.phone}</p>}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-[#082036] dark:text-white">Review your service enquiry</h2>
            <dl className="divide-y divide-[#d6e6ed] rounded-xl border border-[#d6e6ed] bg-[#f2f8fa] px-5 text-sm dark:divide-[#1a3b59] dark:border-[#1a3b59] dark:bg-[#051320]">
              {[
                {label: 'Service', value: values.serviceCategory},
                {label: 'Purifier Type', value: values.purifierType},
                {label: 'Brand / Model', value: values.brandModel || 'Not specified'},
                {label: 'Issue Description', value: values.issueDescription},
                {label: 'City / Locality', value: values.locality},
                {label: 'Preferred Visit', value: `${values.preferredDate} · ${values.preferredTime}`},
                {label: 'Name', value: values.fullName},
                {label: 'Mobile Number', value: values.phone},
                ...(values.photoName ? [{label: 'Photo Selected', value: values.photoName}] : []),
              ].map((row) => (
                <div key={row.label} className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-medium text-[#5a748a] dark:text-[#84a4bc]">{row.label}</dt>
                  <dd className="font-semibold text-[#082036] sm:col-span-2 dark:text-white">{row.value}</dd>
                </div>
              ))}
            </dl>

            {outcome && outcome.kind === 'demo' && (
              <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 dark:border-amber-800 dark:bg-amber-950/40">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-amber-950 dark:text-amber-100">
                      Demo mode — appointment not confirmed yet ({outcome.referenceId})
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-amber-900 dark:text-amber-200">{outcome.message}</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0f766e] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#115e59]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}

            {outcome && outcome.kind === 'error' && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-5 dark:border-rose-900 dark:bg-rose-950/40">
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700 dark:text-rose-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-rose-900 dark:text-rose-100">{outcome.message}</p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0f766e] px-4 text-xs font-semibold text-white"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Continue on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#d6e6ed] pt-6 dark:border-[#1a3b59]">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4)}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#c6dce6] px-5 text-sm font-semibold text-[#082036] transition-colors hover:bg-[#f2f8fa] dark:border-[#1f4566] dark:text-white dark:hover:bg-[#143554]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </button>
          ) : (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 text-sm font-semibold text-[#0f766e] hover:underline dark:text-[#2dd4bf]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire directly on WhatsApp
            </a>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#082036] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f3658] dark:bg-[#22d3ee] dark:text-[#051320] dark:hover:bg-[#67e8f9]"
            >
              Continue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#0f766e] px-5 text-sm font-semibold text-[#0f766e] transition-colors hover:bg-teal-50 dark:border-[#2dd4bf] dark:text-[#2dd4bf] dark:hover:bg-teal-950/40"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send via WhatsApp
              </a>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#082036] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f3658] disabled:opacity-60 dark:bg-[#22d3ee] dark:text-[#051320] dark:hover:bg-[#67e8f9]"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {backendMode === 'live' ? 'Submit Booking Request' : 'Test Submit (Demo Mode)'}
              </button>
            </div>
          )}
        </div>
      </form>
      <p className="mt-4 text-xs text-[#5a748a] dark:text-[#84a4bc]">
        Protected with validation, rate limiting, and honeypot spam checks. Contact links use{' '}
        {siteConfig.contact.phoneDisplay}.
      </p>
    </div>
  );
}
