import {AlertCircle, CheckCircle2, Clock, Info, Loader2, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {useState, type FormEvent} from 'react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {RevealSection} from '../components/MotionPrimitives';
import {buildBreadcrumbSchema, SeoHead} from '../components/SeoHead';
import {siteConfig} from '../config/siteConfig';
import {buildMailtoUrl, buildTelUrl, buildWhatsAppUrl, isSafeExternalUrl} from '../utils/links';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('RO Repair Enquiry');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [outcome, setOutcome] = useState<{kind: 'live-success' | 'demo'; message: string; ref?: string} | null>(null);

  const mailtoUrl = buildMailtoUrl('Enquiry for Auro Water Purifier Services');
  const waUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, ${topic}: ${message || 'I have an enquiry about water purifier service.'}`
  );
  const hasSafeMap =
    Boolean(siteConfig.contact.googleMapsEmbedUrl) && isSafeExternalUrl(siteConfig.contact.googleMapsEmbedUrl);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setOutcome(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (phone.trim().length < 7 || !/^[+\d\s\-()]+$/.test(phone.trim())) {
      setErrorMsg('Please enter a valid mobile number.');
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address or leave it blank.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Please write at least 10 characters in your message.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({fullName, phone, email, topic, message, website}),
      });
      const data = await response.json();
      if (data.ok) {
        setOutcome({kind: 'live-success', message: data.message, ref: data.referenceId});
        setFullName('');
        setPhone('');
        setEmail('');
        setMessage('');
      } else if (data.demo) {
        setOutcome({kind: 'demo', message: data.message, ref: data.referenceId});
      } else {
        setErrorMsg(data.message || 'Unable to send message right now. Please try WhatsApp.');
      }
    } catch {
      setErrorMsg('Connection failed. Please reach us directly on WhatsApp or phone.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-[#c6dce6] bg-white px-3.5 py-3 text-[15px] text-[#082036] placeholder:text-[#7c97aa] focus:border-[#0891b2] focus:outline-none dark:border-[#1f4566] dark:bg-[#051320] dark:text-white dark:placeholder:text-[#587996] dark:focus:border-[#22d3ee]';

  return (
    <>
      <SeoHead
        title="Contact Auro Water Purifier Services | Call & WhatsApp"
        description="Contact Auro Water Purifier Services by phone, WhatsApp or enquiry form for RO repair, servicing, filter quotes and locality availability."
        path="/contact"
        schemas={[
          buildBreadcrumbSchema([
            {name: 'Home', path: '/'},
            {name: 'Contact Us', path: '/contact'},
          ]),
        ]}
      />

      <section className="surface-canvas pt-10 pb-20 sm:pt-14 sm:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Breadcrumbs items={[{label: 'Home', to: '/'}, {label: 'Contact Us'}]} />
          <RevealSection className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0891b2] dark:text-[#22d3ee]">Contact Us</p>
            <h1 className="mt-3 text-[clamp(2.15rem,4vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#082036] dark:text-white">
              Reach our team directly.
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-[#3f586e] dark:text-[#b0c8d9]">
              Call for urgent purifier leaks, message on WhatsApp to share a photo of your model label, or send an
              enquiry below.
            </p>
          </RevealSection>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <RevealSection className="space-y-6 lg:col-span-5">
              {!siteConfig.contact.isConfigured && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/75 p-4 text-sm text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/35 dark:text-amber-100">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                  <p>{siteConfig.contact.ownerNote}</p>
                </div>
              )}

              <div className="divide-y divide-[#d6e6ed] rounded-2xl border border-[#d6e6ed] bg-[#f2f8fa] px-6 dark:divide-[#1a3b59] dark:border-[#1a3b59] dark:bg-[#0d2740]">
                <div className="flex items-start gap-3.5 py-5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#5a748a] dark:text-[#84a4bc]">Phone</p>
                    <a
                      href={buildTelUrl()}
                      className="mt-1 block tabular-nums text-[17px] font-bold text-[#082036] hover:underline dark:text-white"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-5">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#0d9488] dark:text-[#2dd4bf]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#5a748a] dark:text-[#84a4bc]">WhatsApp Enquiry</p>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-[15.5px] font-semibold text-[#0f766e] hover:underline dark:text-[#2dd4bf]"
                    >
                      Start a WhatsApp chat
                    </a>
                  </div>
                </div>

                {mailtoUrl && (
                  <div className="flex items-start gap-3.5 py-5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#5a748a] dark:text-[#84a4bc]">Email</p>
                      <a href={mailtoUrl} className="mt-1 block text-[15px] font-semibold text-[#082036] hover:underline dark:text-white">
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3.5 py-5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#5a748a] dark:text-[#84a4bc]">Service Hours</p>
                    <p className="mt-1 text-[15px] text-[#082036] dark:text-white">
                      {siteConfig.contact.serviceHours || 'Add verified hours in siteConfig.ts'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0891b2] dark:text-[#22d3ee]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#5a748a] dark:text-[#84a4bc]">Business Address</p>
                    <p className="mt-1 text-[15px] text-[#082036] dark:text-white">
                      {siteConfig.contact.addressLine
                        ? `${siteConfig.contact.addressLine}${siteConfig.contact.cityStatePin ? `, ${siteConfig.contact.cityStatePin}` : ''}`
                        : 'Add verified business address in siteConfig.ts'}
                    </p>
                  </div>
                </div>
              </div>

              {hasSafeMap ? (
                <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#d6e6ed] dark:border-[#1a3b59]">
                  <iframe
                    src={siteConfig.contact.googleMapsEmbedUrl}
                    title="Auro Water Purifier Services location map"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#c6dce6] p-6 text-sm text-[#5a748a] dark:border-[#1f4566] dark:text-[#84a4bc]">
                  Map embed remains hidden until your verified Google Maps URL is added to{' '}
                  <code className="text-[12.5px]">siteConfig.contact.googleMapsEmbedUrl</code>.
                </div>
              )}
            </RevealSection>

            <RevealSection delay={0.08} className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#d6e6ed] bg-white p-6 sm:p-8 lg:p-10 dark:border-[#1a3b59] dark:bg-[#0d2740]"
              >
                <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#082036] dark:text-white">Send an enquiry</h2>
                <p className="mt-2 text-sm text-[#5a748a] dark:text-[#84a4bc]">
                  Fields marked with * are required. Protected with validation, rate limiting, and honeypot checks.
                </p>

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                        Full name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                        Mobile number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 00000 00000"
                        className={`${inputClass} tabular-nums`}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                        Email (optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-topic" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                        Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className={inputClass}
                      >
                        <option>RO Repair Enquiry</option>
                        <option>Filter / Membrane Quote</option>
                        <option>Installation &amp; Relocation</option>
                        <option>Maintenance Plan</option>
                        <option>Feedback</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-[#082036] dark:text-white">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help with your water purifier?"
                      className={inputClass}
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {outcome?.kind === 'live-success' && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-950 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-100">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {outcome.message} {outcome.ref ? `(Ref: ${outcome.ref})` : ''}
                    </span>
                  </div>
                )}

                {outcome?.kind === 'demo' && (
                  <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">
                    <p>{outcome.message}</p>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#0f766e] px-4 text-xs font-semibold text-white"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send Message via WhatsApp
                    </a>
                  </div>
                )}

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#082036] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f3658] disabled:opacity-60 dark:bg-[#22d3ee] dark:text-[#051320] dark:hover:bg-[#67e8f9]"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                    Send Enquiry
                  </button>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#c6dce6] px-5 text-sm font-semibold text-[#082036] hover:bg-[#f2f8fa] dark:border-[#1f4566] dark:text-white dark:hover:bg-[#143554]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0d9488] dark:text-[#2dd4bf]" aria-hidden="true" />
                    WhatsApp Instead
                  </a>
                </div>
              </form>
            </RevealSection>
          </div>
        </div>
      </section>
    </>
  );
}
