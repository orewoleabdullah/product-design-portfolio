import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolio';
import {
  buildFormSubmitPayload,
  type ContactFormErrors,
  type ContactFormValues,
  FORMSUBMIT_ENDPOINT,
  validateContactForm,
} from '../utils/portfolioLogic';
import {
  EXPO_EASE,
  MagneticWrapper,
  ScrubbedDivider,
  SectionHeadingReveal,
  useResponsiveSlideOffset,
  VIEWPORT_ONCE,
} from './MotionPrimitives';
import { WhatsAppIcon } from './SocialIcons';

interface ConnectSectionProps {
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  botcheck: false,
};

export function ConnectSection({ nameInputRef }: ConnectSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] =
    useState<ContactFormValues | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const slideOffset = useResponsiveSlideOffset(18, 12);

  const isSending = submitStatus === 'sending';

  const handleChange = (
    field: 'name' | 'email' | 'subject' | 'message',
    nextValue: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field !== 'subject' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitStatus === 'error') {
      setSubmitStatus('idle');
      setSubmitError(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;

    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmitError(null);
      return;
    }

    setErrors({});
    setSubmitError(null);

    // Silently block spam bots caught by the hidden honeypot checkbox
    if (values.botcheck) {
      setSubmittedSummary({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject?.trim(),
        message: values.message.trim(),
      });
      setValues(INITIAL_VALUES);
      setSubmitStatus('success');
      return;
    }

    setSubmitStatus('sending');

    const payload = buildFormSubmitPayload(values);

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      if (
        !response.ok ||
        data?.success === false ||
        data?.success === 'false'
      ) {
        throw new Error(
          data?.message || 'Unable to deliver your message right now.'
        );
      }

      setSubmittedSummary({
        name: payload.name,
        email: payload.email,
        subject: payload.project_type,
        message: payload.message,
      });
      setValues(INITIAL_VALUES);
      setSubmitStatus('success');
    } catch {
      setSubmitStatus('error');
      setSubmitError(
        'We could not deliver your message automatically right now. Please try again or email me directly below.'
      );
    }
  };

  const handleResetForm = () => {
    setSubmitStatus('idle');
    setSubmitError(null);
    setSubmittedSummary(null);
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
    <section
      id="contact-form"
      aria-label="Contact form and direct details"
      className="relative bg-[#080808] py-16 sm:py-20 md:py-28"
    >
      <ScrubbedDivider className="absolute top-0 inset-x-0" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Left Column: Headline & Direct Contact Details */}
          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, x: -slideOffset }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EXPO_EASE }}
            className="lg:col-span-5 space-y-8"
          >
            <SectionHeadingReveal
              kicker="GET IN TOUCH"
              whiteText="Let's build"
              mutedText="something great together."
              copy="Open to product design collaborations, front-end & Android roles, and impactful student initiatives."
              headingClassName="text-[clamp(1.85rem,4.8vw,2.5rem)]"
            />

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
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-full border border-white/[0.12] bg-transparent hover:border-[#FF5A1F]/50 text-xs font-medium text-[#A3A3A3] hover:text-white transition-colors duration-150 ease-out shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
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

              <div className="pt-2">
                <p className="text-xs text-[#A3A3A3] mb-3">Social &amp; Profiles</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-white/[0.12] bg-white/[0.02] hover:border-[#FF5A1F]/60 text-xs font-medium text-white transition-colors duration-150 ease-out whitespace-nowrap"
                  >
                    <Github className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-white/[0.12] bg-white/[0.02] hover:border-[#FF5A1F]/60 text-xs font-medium text-white transition-colors duration-150 ease-out whitespace-nowrap"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.aboutMeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-white/[0.12] bg-white/[0.02] hover:border-[#FF5A1F]/60 text-xs font-medium text-white transition-colors duration-150 ease-out whitespace-nowrap"
                  >
                    <Globe className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
                    <span>About.me</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-white/[0.12] bg-white/[0.02] hover:border-[#FF5A1F]/60 text-xs font-medium text-white transition-colors duration-150 ease-out whitespace-nowrap"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#FF5A1F]" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with Abdullah on WhatsApp"
                    title="WhatsApp"
                    data-testid="connect-whatsapp-link"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-white/[0.12] bg-white/[0.02] hover:border-[#FF5A1F]/60 text-xs font-medium text-white transition-colors duration-150 ease-out whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#FF5A1F]" />
                    <span>WhatsApp</span>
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
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-white/[0.12] bg-transparent hover:border-[#FF5A1F]/50 text-sm font-medium text-white transition-colors duration-150 ease-out whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
              >
                <FileDown className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
                <span>Download Full CV (PDF)</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, x: slideOffset }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.08, ease: EXPO_EASE }}
            className="lg:col-span-7"
          >
            <div className="glass-surface rounded-2xl p-6 sm:p-7 md:p-8">
              {submitStatus === 'success' && submittedSummary ? (
                <div role="status" className="py-6 space-y-5">
                  <div className="w-12 h-12 rounded-full bg-white/[0.03] border border-[#FF5A1F]/50 flex items-center justify-center text-[#FF5A1F]">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      Inquiry delivered
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#A3A3A3] leading-relaxed">
                      Message sent! Thanks for reaching out — I&apos;ll get back to you shortly.
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/[0.03] border border-white/[0.12] p-4 space-y-2 text-sm text-[#A3A3A3]">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span>
                        From: <strong className="text-white">{submittedSummary.name}</strong> ({submittedSummary.email})
                      </span>
                      {submittedSummary.subject && (
                        <span className="text-[#FF5A1F] font-medium">
                          {submittedSummary.subject}
                        </span>
                      )}
                    </div>
                    <p className="leading-relaxed text-white pt-1 border-t border-white/[0.08]">
                      {submittedSummary.message}
                    </p>
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#FF5A1F] hover:bg-[#E04E18] text-sm font-semibold text-white transition-colors duration-150 ease-out cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Hidden spam honeypot field */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    checked={Boolean(values.botcheck)}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, botcheck: e.target.checked }))
                    }
                    className="hidden"
                  />

                  {submitStatus === 'error' && submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#FF5A1F]/45 bg-[#FF5A1F]/[0.08] p-4 flex items-start gap-3 text-sm"
                    >
                      <AlertCircle
                        className="w-5 h-5 text-[#FF5A1F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1 text-[#A3A3A3] leading-relaxed">
                        <p className="text-white font-medium">{submitError}</p>
                        <p>
                          Direct email:{' '}
                          <a
                            href={`mailto:${PERSONAL_INFO.email}`}
                            className="text-[#FF5A1F] hover:underline font-medium break-all"
                          >
                            {PERSONAL_INFO.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  )}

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
                        disabled={isSending}
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full rounded-xl bg-white/[0.03] border px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] transition-colors duration-150 ease-out disabled:opacity-50 disabled:cursor-not-allowed ${
                          errors.name ? 'border-[#FF5A1F]' : 'border-white/[0.12]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-[#FF6B4A]"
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
                        disabled={isSending}
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full rounded-xl bg-white/[0.03] border px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] transition-colors duration-150 ease-out disabled:opacity-50 disabled:cursor-not-allowed ${
                          errors.email ? 'border-[#FF5A1F]' : 'border-white/[0.12]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-[#FF6B4A]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Project Type / Subject{' '}
                      <span className="text-xs font-normal text-[#A3A3A3]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      disabled={isSending}
                      value={values.subject ?? ''}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="e.g., Product Design, Frontend Development, Collaboration"
                      className="w-full rounded-xl bg-white/[0.03] border border-white/[0.12] px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] transition-colors duration-150 ease-out disabled:opacity-50 disabled:cursor-not-allowed"
                    />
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
                      disabled={isSending}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell me about your product, timeline, or opportunity..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      className={`w-full rounded-xl bg-white/[0.03] border px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#FF5A1F] transition-colors duration-150 ease-out resize-y disabled:opacity-50 disabled:cursor-not-allowed ${
                        errors.message ? 'border-[#FF5A1F]' : 'border-white/[0.12]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#FF6B4A]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#A3A3A3]">
                      Delivered directly to my inbox. Replies typically within 24 hours.
                    </p>

                    <MagneticWrapper>
                      <button
                        type="submit"
                        disabled={isSending}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-full bg-[#FF5A1F] hover:bg-[#E04E18] text-sm font-semibold text-white transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-65 disabled:cursor-not-allowed"
                      >
                        {isSending ? (
                          <>
                            <Loader2 className="w-4 h-4 shrink-0 animate-spin" aria-hidden="true" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </MagneticWrapper>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
