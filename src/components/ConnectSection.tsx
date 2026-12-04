import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolio';
import {
  buildMailtoHref,
  type ContactFormErrors,
  type ContactFormValues,
  validateContactForm,
} from '../utils/portfolioLogic';

interface ConnectSectionProps {
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  message: '',
};

export function ConnectSection({ nameInputRef }: ConnectSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(
    null
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (
    field: keyof ContactFormValues,
    nextValue: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedData({
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    });
    setValues(INITIAL_VALUES);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback if clipboard permissions are blocked in headless environments
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <footer
      id="connect"
      className="relative bg-[#080808] border-t border-white/[0.08] pt-20 pb-12 sm:pt-24"
    >
      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Headline & Direct Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-semibold text-[#FF5A1F] mb-2">
                Get in Touch
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white [text-wrap:balance]">
                Let&apos;s build something great together.
              </h2>
              <p className="mt-4 text-base text-[#A3A3A3] leading-relaxed">
                Open to product design collaborations, front-end engineering roles, and student startup initiatives.
              </p>
            </div>

            <div className="space-y-4 border-t border-white/[0.12] pt-6">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#A3A3A3]">Location</p>
                  <p className="text-sm sm:text-[15px] font-medium text-white">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#A3A3A3]">Email</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm sm:text-[15px] font-medium text-white hover:text-[#FF5A1F] transition-colors duration-150 ease-out break-all"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/[0.12] bg-transparent hover:border-[#FF5A1F]/50 text-xs font-medium text-[#A3A3A3] hover:text-white transition-colors duration-150 ease-out shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[#A3A3A3]">Phone</p>
                  <a
                    href={PERSONAL_INFO.phoneHref}
                    className="text-sm sm:text-[15px] font-medium text-white hover:text-[#FF5A1F] transition-colors duration-150 ease-out font-mono-tabular"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.12] flex items-center justify-center text-[#FF5A1F] shrink-0">
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#A3A3A3]">LinkedIn</p>
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-[15px] font-medium text-white hover:text-[#FF5A1F] transition-colors duration-150 ease-out break-all"
                  >
                    {PERSONAL_INFO.linkedinLabel}
                  </a>
                </div>
              </div>
            </div>

            <div>
              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Abdullah_Orewole_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/[0.12] bg-transparent hover:border-[#FF5A1F]/50 text-sm font-medium text-white transition-colors duration-150 ease-out whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
              >
                <FileDown className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
                <span>Download Full CV (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-surface rounded-2xl p-6 sm:p-8">
              {submittedData ? (
                <div
                  role="status"
                  className="py-6 space-y-5"
                >
                  <div className="w-12 h-12 rounded-full bg-white/[0.03] border border-[#FF5A1F]/50 flex items-center justify-center text-[#FF5A1F]">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      Message prepared for Abdullah
                    </h3>
                    <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed">
                      Thanks, <strong className="text-white">{submittedData.name}</strong>. Your inquiry from{' '}
                      <span className="text-white">{submittedData.email}</span> is ready—you can launch your email client directly below or send another note.
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/[0.03] border border-white/[0.12] p-4 text-sm text-[#A3A3A3]">
                    <p className="text-xs text-[#A3A3A3] mb-1">Message summary</p>
                    <p className="leading-relaxed text-white">{submittedData.message}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={buildMailtoHref(PERSONAL_INFO.email, submittedData)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#FF5A1F] hover:bg-[#E04E18] text-sm font-semibold text-white transition-colors duration-150 ease-out whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex items-center px-5 py-2.5 rounded-full border border-white/[0.12] bg-transparent hover:border-white/40 text-sm font-medium text-white transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-white mb-2"
                      >
                        Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full rounded-xl bg-white/[0.03] border px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] transition-colors duration-150 ease-out ${
                          errors.name ? 'border-[#FF5A1F]' : 'border-white/[0.12]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs text-[#FF5A1F]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-white mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full rounded-xl bg-white/[0.03] border px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] transition-colors duration-150 ease-out ${
                          errors.email ? 'border-[#FF5A1F]' : 'border-white/[0.12]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs text-[#FF5A1F]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell me about your product, timeline, or opportunity..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      className={`w-full rounded-xl bg-white/[0.03] border px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] transition-colors duration-150 ease-out resize-y ${
                        errors.message ? 'border-[#FF5A1F]' : 'border-white/[0.12]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs text-[#FF5A1F]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#A3A3A3]">
                      Replies typically within 24 hours.
                    </p>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#FF5A1F] hover:bg-[#E04E18] text-sm font-semibold text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Send Message</span>
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Quiet Footer Row */}
        <div className="mt-16 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A3A3A3]">
          <p>
            © 2026 {PERSONAL_INFO.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="hover:text-white transition-colors duration-150 ease-out whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
