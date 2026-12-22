import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Mail, MessageCircle, AlertCircle, Loader2, Send } from 'lucide-react';
import { CLUB_INFO, FITNESS_GOALS } from '../data/clubData';
import { Reveal } from './Reveal';

interface InquirySectionProps {
  selectedPlan: string;
  selectedGoal: string;
}

interface FormState {
  fullName: string;
  mobile: string;
  email: string;
  plan: string;
  fitnessGoal: string;
  contactMethod: string;
  message: string;
}

interface SubmissionSuccess {
  referenceId: string;
  savedAt: string;
  webhookDelivered: boolean;
  whatsappUrl: string;
  summary: {
    fullName: string;
    plan: string;
    fitnessGoal: string;
    contactMethod: string;
  };
}

const PLAN_OPTIONS = ['Basic Membership', 'Pro Membership', 'Elite Membership', 'Not Sure Yet'];
const CONTACT_METHODS = ['WhatsApp', 'Phone Call', 'Email'];

export function InquirySection({ selectedPlan, selectedGoal }: InquirySectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    mobile: '',
    email: '',
    plan: selectedPlan || 'Pro Membership',
    fitnessGoal: selectedGoal || 'Build Strength',
    contactMethod: 'WhatsApp',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    if (selectedPlan) {
      setForm((prev) => ({ ...prev, plan: selectedPlan }));
      setConfirmation(null);
    }
  }, [selectedPlan]);

  useEffect(() => {
    if (selectedGoal) {
      const match = FITNESS_GOALS.find((g) => g.toLowerCase() === selectedGoal.toLowerCase());
      setForm((prev) => ({
        ...prev,
        fitnessGoal: match ?? selectedGoal,
        message: prev.message || `I would like more information about ${selectedGoal}.`,
      }));
      setConfirmation(null);
    }
  }, [selectedGoal]);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      next.mobile = 'Please enter a valid mobile number (7–15 digits).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!PLAN_OPTIONS.includes(form.plan)) {
      next.plan = 'Please select a membership plan.';
    }
    if (form.fitnessGoal.trim().length < 2) {
      next.fitnessGoal = 'Please choose or enter a fitness goal.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
        referenceId?: string;
        savedAt?: string;
        webhookDelivered?: boolean;
        whatsappUrl?: string;
        summary?: SubmissionSuccess['summary'];
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(data.error || 'Could not submit inquiry. Please try again.');
        return;
      }

      if (data.referenceId && data.whatsappUrl && data.summary && data.savedAt) {
        setConfirmation({
          referenceId: data.referenceId,
          savedAt: data.savedAt,
          webhookDelivered: Boolean(data.webhookDelivered),
          whatsappUrl: data.whatsappUrl,
          summary: data.summary,
        });
      }
    } catch {
      setSubmitError(
        'Unable to reach the inquiry server right now. Please try again or contact us directly on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildMailtoHref = () => {
    if (!confirmation) return CLUB_INFO.emailHref;
    const subject = `Membership Inquiry (${confirmation.referenceId}) - ${confirmation.summary.plan}`;
    const body = [
      `Reference: ${confirmation.referenceId}`,
      `Name: ${confirmation.summary.fullName}`,
      `Plan: ${confirmation.summary.plan}`,
      `Goal: ${confirmation.summary.fitnessGoal}`,
      `Preferred Contact: ${confirmation.summary.contactMethod}`,
      `Phone: ${form.mobile}`,
      `Email: ${form.email}`,
      form.message ? `Message: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `${CLUB_INFO.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const inputBase =
    'mt-1.5 w-full rounded-sm border border-white/15 bg-[#121212] px-4 py-3 text-sm text-white placeholder-[#7d7d7d] transition-colors focus:border-[#C6FF00] focus:outline-none';

  return (
    <section id="inquiry" className="border-t border-white/8 bg-[#111111] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C6FF00]">
              Membership Desk
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.75rem)] font-extrabold leading-[0.98] tracking-tight text-white">
              START YOUR INQUIRY.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#BDBDBD]">
              Submit your details to request membership availability, schedule a club walkthrough,
              or discuss coaching options. Every submission is recorded on our backend and prepares
              an instant WhatsApp handoff message with your reference ID.
            </p>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-xs font-medium text-[#BDBDBD]">Direct WhatsApp Desk</p>
                <a
                  href={`https://wa.me/${CLUB_INFO.whatsappDigits}?text=${encodeURIComponent('Hi Ironforge Fitness Club, I would like information about membership plans.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 text-base font-semibold text-white transition-colors hover:text-[#C6FF00]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C6FF00]" />
                  <span className="tabular-nums">{CLUB_INFO.whatsappDisplay}</span>
                </a>
              </div>

              <div>
                <p className="text-xs font-medium text-[#BDBDBD]">Membership Email</p>
                <a
                  href={CLUB_INFO.emailHref}
                  className="mt-1 inline-flex items-center gap-2 text-base font-semibold text-white transition-colors hover:text-[#C6FF00]"
                >
                  <Mail className="h-4 w-4 text-[#C6FF00]" />
                  <span>{CLUB_INFO.email}</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="rounded-sm border border-white/12 bg-[#1a1a1a] p-6 sm:p-9">
              {confirmation ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[#C6FF00]" />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#C6FF00] tabular-nums">
                        Reference {confirmation.referenceId}
                      </p>
                      <h3 className="mt-1 font-display text-3xl font-extrabold text-white">
                        INQUIRY RECEIVED
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">
                        Your membership request has been validated and logged by our backend.
                        {confirmation.webhookDelivered
                          ? ' It was also forwarded to the configured webhook destination.'
                          : ' For immediate confirmation with the front desk, send your pre-filled summary via WhatsApp or email below.'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 border-y border-white/10 py-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-[#BDBDBD]">Name</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {confirmation.summary.fullName}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#BDBDBD]">Selected Plan</p>
                      <p className="mt-0.5 text-sm font-semibold text-[#C6FF00]">
                        {confirmation.summary.plan}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#BDBDBD]">Fitness Goal</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {confirmation.summary.fitnessGoal}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#BDBDBD]">Preferred Contact</p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {confirmation.summary.contactMethod}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={confirmation.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#C6FF00] px-5 py-3 text-sm font-bold tracking-wider text-[#111111] transition-colors hover:bg-white"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
                      <span>SEND VIA WHATSAPP</span>
                    </a>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-sm font-bold tracking-wider text-white transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>SEND VIA EMAIL</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setConfirmation(null);
                      setForm({
                        fullName: '',
                        mobile: '',
                        email: '',
                        plan: 'Pro Membership',
                        fitnessGoal: 'Build Strength',
                        contactMethod: 'WhatsApp',
                        message: '',
                      });
                    }}
                    className="cursor-pointer text-xs font-semibold text-[#BDBDBD] underline-offset-4 transition-colors hover:text-[#C6FF00] hover:underline"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submitError ? (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-sm border border-red-400/40 bg-red-950/40 px-4 py-3 text-sm text-red-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                      <span>{submitError}</span>
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-[#E5E5E5]">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Alex Morgan"
                        className={inputBase}
                      />
                      {errors.fullName ? (
                        <p className="mt-1.5 text-xs text-red-300">{errors.fullName}</p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="mobile" className="block text-xs font-semibold text-[#E5E5E5]">
                        Mobile Number *
                      </label>
                      <input
                        id="mobile"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={form.mobile}
                        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                        placeholder="+1 (512) 555-0123"
                        className={`${inputBase} tabular-nums`}
                      />
                      {errors.mobile ? (
                        <p className="mt-1.5 text-xs text-red-300">{errors.mobile}</p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#E5E5E5]">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="alex@example.com"
                        className={inputBase}
                      />
                      {errors.email ? (
                        <p className="mt-1.5 text-xs text-red-300">{errors.email}</p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="plan" className="block text-xs font-semibold text-[#E5E5E5]">
                        Interested Membership Plan *
                      </label>
                      <select
                        id="plan"
                        value={form.plan}
                        onChange={(e) => setForm({ ...form, plan: e.target.value })}
                        className={inputBase}
                      >
                        {PLAN_OPTIONS.map((option) => (
                          <option key={option} value={option} className="bg-[#1a1a1a] text-white">
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.plan ? (
                        <p className="mt-1.5 text-xs text-red-300">{errors.plan}</p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fitnessGoal"
                        className="block text-xs font-semibold text-[#E5E5E5]"
                      >
                        Fitness Goal *
                      </label>
                      <select
                        id="fitnessGoal"
                        value={FITNESS_GOALS.includes(form.fitnessGoal) ? form.fitnessGoal : 'custom'}
                        onChange={(e) => {
                          if (e.target.value !== 'custom') {
                            setForm({ ...form, fitnessGoal: e.target.value });
                          }
                        }}
                        className={inputBase}
                      >
                        {FITNESS_GOALS.map((goal) => (
                          <option key={goal} value={goal} className="bg-[#1a1a1a] text-white">
                            {goal}
                          </option>
                        ))}
                        {!FITNESS_GOALS.includes(form.fitnessGoal) ? (
                          <option value="custom" className="bg-[#1a1a1a] text-white">
                            {form.fitnessGoal}
                          </option>
                        ) : null}
                      </select>
                      {errors.fitnessGoal ? (
                        <p className="mt-1.5 text-xs text-red-300">{errors.fitnessGoal}</p>
                      ) : null}
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#E5E5E5]">
                        Preferred Contact Method *
                      </span>
                      <div className="mt-1.5 grid grid-cols-3 gap-2">
                        {CONTACT_METHODS.map((method) => {
                          const active = form.contactMethod === method;
                          return (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setForm({ ...form, contactMethod: method })}
                              className={`min-h-[44px] cursor-pointer rounded-sm border px-2 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                                active
                                  ? 'border-[#C6FF00] bg-[#C6FF00] text-[#111111]'
                                  : 'border-white/15 bg-[#121212] text-[#BDBDBD] hover:border-white/40 hover:text-white'
                              }`}
                            >
                              {method}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-[#E5E5E5]">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your preferred training times, experience level, or questions..."
                      className={`${inputBase} resize-y`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#C6FF00] px-6 py-3.5 text-sm font-bold tracking-wider text-[#111111] transition-colors duration-200 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>SUBMITTING INQUIRY...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" strokeWidth={2.5} />
                        <span>REQUEST MEMBERSHIP INFORMATION</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
