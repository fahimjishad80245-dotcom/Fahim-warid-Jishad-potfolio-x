import { type FormEvent, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import type { ContactChannel } from '../types/content';
import { Reveal } from './Reveal';

interface ContactProps {
  prefilledSubject: string;
  onClearPrefill: () => void;
}

interface FormState {
  name: string;
  email: string;
  service: string;
  message: string;
  honeypot: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const channelIconMap: Record<ContactChannel['id'], typeof Mail> = {
  email: Mail,
  phone: Phone,
  whatsapp: MessageCircle,
  linkedin: Linkedin,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact({ prefilledSubject, onClearPrefill }: ContactProps) {
  const { brand, contact } = siteConfig;
  const phoneChannel = contact.channels.find((ch) => ch.id === 'phone');
  const whatsappChannel = contact.channels.find((ch) => ch.id === 'whatsapp');
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    service: contact.serviceOptions[0],
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedMode, setSubmittedMode] = useState<'none' | 'preview' | 'sent'>('none');
  const [submitError, setSubmitError] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!prefilledSubject) return;
    const matchedOption = contact.serviceOptions.find((opt) =>
      opt.toLowerCase().includes(prefilledSubject.toLowerCase()),
    );
    setForm((prev) => ({
      ...prev,
      service: matchedOption ?? prev.service,
      message: prev.message
        ? prev.message
        : `Hello Fahim, I would like to discuss ${prefilledSubject}.`,
    }));
    setSubmittedMode('none');
    onClearPrefill();
  }, [prefilledSubject, contact.serviceOptions, onClearPrefill]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 15) {
      nextErrors.message = 'Please share a brief message (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    if (form.honeypot.trim() !== '') {
      setSubmittedMode('preview');
      return;
    }

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);

    try {
      if (contact.formEndpoint.trim()) {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            service: form.service,
            message: form.message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Unable to send message right now.');
        setSubmittedMode('sent');
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 400));
        setSubmittedMode('preview');
      }

      setForm({
        name: '',
        email: '',
        service: contact.serviceOptions[0],
        message: '',
        honeypot: '',
      });
      setErrors({});
    } catch {
      setSubmitError(
        'Your message could not be delivered right now. Please try again or reach out via LinkedIn directly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async (channel: ContactChannel) => {
    try {
      await navigator.clipboard.writeText(channel.value);
      setCopiedId(channel.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#090909] py-24 sm:py-28 lg:py-32"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="section-eyebrow">{contact.eyebrow}</p>
              <h2
                id="contact-heading"
                className="mt-6 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.15] text-ink-primary"
              >
                {contact.heading}
              </h2>
              <p className="mt-5 text-[15px] font-light leading-[1.78] text-ink-secondary">
                {contact.intro}
              </p>
            </Reveal>

            <Reveal delay={90}>
              <div className="mt-10 space-y-4">
                {contact.channels.map((channel) => {
                  const Icon = channelIconMap[channel.id];
                  const isExternal = channel.href.startsWith('http');
                  const isCopied = copiedId === channel.id;

                  return (
                    <div
                      key={channel.id}
                      className={`group border p-5 transition-colors duration-300 hover:border-gold/45 ${
                        channel.isPlaceholder
                          ? 'border-ink-primary/10 bg-[#111111]'
                          : 'border-gold/35 bg-[#141414]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex min-w-0 items-start gap-4">
                          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-gold/30 bg-[#090909] text-gold">
                            <Icon className="h-4 w-4" strokeWidth={1.5} />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                              {channel.label}
                            </p>
                            <a
                              href={channel.href}
                              target={isExternal ? '_blank' : undefined}
                              rel={isExternal ? 'noopener noreferrer' : undefined}
                              className="mt-1 inline-flex max-w-full items-center gap-1.5 font-sans text-[14px] text-ink-primary transition-colors hover:text-gold-light"
                            >
                              <span className="min-w-0 [overflow-wrap:anywhere]">
                                {channel.value}
                              </span>
                              {isExternal && <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />}
                            </a>
                            <p className="mt-1 text-[11px] font-light text-ink-muted">
                              {channel.helper}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopy(channel)}
                          aria-label={`Copy ${channel.label}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-ink-primary/10 text-ink-secondary transition-colors hover:border-gold hover:text-gold"
                        >
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5 text-gold" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* Quick action buttons for Phone & WhatsApp */}
                <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                  {phoneChannel && (
                    <a
                      href={phoneChannel.href}
                      className="btn-luxury-ghost w-full px-4 py-3 text-[11px]"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} />
                      <span>Call Phone</span>
                    </a>
                  )}
                  {whatsappChannel && (
                    <a
                      href={whatsappChannel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-luxury-primary w-full px-4 py-3 text-[11px]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>WhatsApp Chat</span>
                    </a>
                  )}
                </div>

                <a
                  href={brand.cvUrl}
                  download={brand.cvDownloadName}
                  className="btn-luxury-ghost mt-1 w-full justify-between px-5"
                >
                  <span>Download ATS-Friendly CV (PDF)</span>
                  <Download className="h-4 w-4 text-gold" strokeWidth={1.6} />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="border border-ink-primary/10 bg-[#141414] p-7 sm:p-10">
              {submittedMode !== 'none' ? (
                <div role="status" aria-live="polite" className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-gold" strokeWidth={1.3} />
                  <h3 className="mt-5 font-display text-2xl font-normal text-ink-primary">
                    {submittedMode === 'sent'
                      ? 'Thank you — message received.'
                      : 'Validation passed (preview mode).'}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-[14px] font-light leading-relaxed text-ink-secondary">
                    {submittedMode === 'sent'
                      ? 'Your inquiry has been submitted. I will follow up shortly via the email address you provided.'
                      : 'Your message passed all validation checks. To receive live submissions on Vercel, paste a free Formspree or Web3Forms endpoint into contact.formEndpoint inside src/data/siteConfig.ts.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedMode('none')}
                    className="btn-luxury-ghost mt-8"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Contact inquiry form">
                  <div className="mb-8 border-b border-ink-primary/10 pb-5">
                    <h3 className="font-display text-2xl font-normal text-ink-primary">
                      Send an Inquiry
                    </h3>
                    <p className="mt-1.5 text-[13px] font-light text-ink-secondary">
                      All fields marked * are required.
                    </p>
                  </div>

                  {/* Honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-company">Leave blank</label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.honeypot}
                      onChange={(e) => setForm((prev) => ({ ...prev, honeypot: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-ink-secondary"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.name}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        className={`mt-2.5 w-full border bg-[#090909] px-4 py-3.5 text-[14px] text-ink-primary placeholder:text-ink-muted focus:border-gold focus:outline-none ${
                          errors.name ? 'border-red-400/70' : 'border-ink-primary/15'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="mt-2 text-xs text-red-300">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-medium uppercase tracking-[0.2em] text-ink-secondary"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        className={`mt-2.5 w-full border bg-[#090909] px-4 py-3.5 text-[14px] text-ink-primary placeholder:text-ink-muted focus:border-gold focus:outline-none ${
                          errors.email ? 'border-red-400/70' : 'border-ink-primary/15'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="mt-2 text-xs text-red-300">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6">
                    <label
                      htmlFor="contact-service"
                      className="block text-[11px] font-medium uppercase tracking-[0.2em] text-ink-secondary"
                    >
                      Area of Interest
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={form.service}
                      onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                      className="mt-2.5 w-full border border-ink-primary/15 bg-[#090909] px-4 py-3.5 text-[14px] text-ink-primary focus:border-gold focus:outline-none"
                    >
                      {contact.serviceOptions.map((option) => (
                        <option key={option} value={option} className="bg-[#090909] text-ink-primary">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-6">
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-medium uppercase tracking-[0.2em] text-ink-secondary"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Briefly describe the role, agency scope, or project..."
                      value={form.message}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      className={`mt-2.5 w-full resize-y border bg-[#090909] px-4 py-3.5 text-[14px] text-ink-primary placeholder:text-ink-muted focus:border-gold focus:outline-none ${
                        errors.message ? 'border-red-400/70' : 'border-ink-primary/15'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-2 text-xs text-red-300"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="mt-5 border border-red-400/35 bg-red-950/20 px-4 py-3 text-xs text-red-200"
                    >
                      {submitError}
                    </p>
                  )}

                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[11px] font-light text-ink-muted">
                      {contact.formEndpoint
                        ? 'Connected to configured form endpoint.'
                        : 'Preview mode — add formEndpoint in siteConfig.ts to enable live email delivery.'}
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-luxury-primary shrink-0 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                      <Send className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
