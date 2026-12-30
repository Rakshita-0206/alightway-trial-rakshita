import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Lock,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { BUDGET_OPTIONS, PROJECT_INFO } from '../data/projectData';
import { getCurrentAttribution } from '../lib/attribution';
import { submitEnquiry } from '../lib/api';
import {
  hasValidationErrors,
  normalizeIndianPhone,
  validateBudget,
  validateConsent,
  validateEnquiryForm,
  validateName,
  validatePhone,
} from '../lib/validation';
import type {
  AttributionParams,
  BudgetOptionValue,
  EnquiryFormValues,
  ValidationErrors,
} from '../types/enquiry';
import { SectionHeading } from './SectionHeading';

const INITIAL_VALUES: EnquiryFormValues = {
  name: '',
  phone: '',
  budget: '',
  consent: false,
};

interface SubmissionState {
  status: 'idle' | 'submitting' | 'success' | 'error';
  message?: string;
  referenceId?: string;
  submittedName?: string;
  attributionCaptured?: AttributionParams;
}

export function EnquirySection() {
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<keyof EnquiryFormValues, boolean>>({
    name: false,
    phone: false,
    budget: false,
    consent: false,
  });
  const [honeypot, setHoneypot] = useState('');
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const isSubmittingRef = useRef(false);
  const lastSubmittedSignatureRef = useRef<{ signature: string; timestamp: number } | null>(null);

  const handleFieldChange = <K extends keyof EnquiryFormValues>(
    field: K,
    value: EnquiryFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (submission.status === 'error') {
      setSubmission({ status: 'idle' });
    }
    if (touched[field]) {
      let fieldError: string | undefined;
      if (field === 'name') fieldError = validateName(String(value));
      if (field === 'phone') fieldError = validatePhone(String(value));
      if (field === 'budget') fieldError = validateBudget(String(value));
      if (field === 'consent') fieldError = validateConsent(Boolean(value));
      setErrors((prev) => ({ ...prev, [field]: fieldError }));
    }
  };

  const handleBlur = (field: keyof EnquiryFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    let fieldError: string | undefined;
    if (field === 'name') fieldError = validateName(values.name);
    if (field === 'phone') fieldError = validatePhone(values.phone);
    if (field === 'budget') fieldError = validateBudget(values.budget);
    if (field === 'consent') fieldError = validateConsent(values.consent);
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Prevent accidental rapid double submission
    if (isSubmittingRef.current) return;

    setTouched({ name: true, phone: true, budget: true, consent: true });
    const validationErrors = validateEnquiryForm(values);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      const firstInvalid = ['name', 'phone', 'budget', 'consent'].find(
        (key) => validationErrors[key as keyof ValidationErrors],
      );
      if (firstInvalid) {
        document.getElementById(`enquiry-${firstInvalid}`)?.focus();
      }
      return;
    }

    const normalizedPhone = normalizeIndianPhone(values.phone);
    const cleanName = values.name.trim();
    const signature = `${cleanName.toLowerCase()}|${normalizedPhone}|${values.budget}`;

    // Guard against duplicate submission of identical details within 60 seconds
    const last = lastSubmittedSignatureRef.current;
    if (last && last.signature === signature && Date.now() - last.timestamp < 60_000) {
      setSubmission({
        status: 'error',
        message: 'This enquiry was just submitted. Please wait a moment before sending it again.',
      });
      return;
    }

    isSubmittingRef.current = true;
    setSubmission({ status: 'submitting' });

    const attribution = getCurrentAttribution();

    const result = await submitEnquiry({
      name: cleanName,
      phone: normalizedPhone,
      budget: values.budget as BudgetOptionValue,
      consent: true,
      utm_source: attribution.utm_source || '',
      utm_campaign: attribution.utm_campaign || '',
      utm_content: attribution.utm_content || '',
      fbclid: attribution.fbclid || '',
      company_website: honeypot,
      page_url: typeof window !== 'undefined' ? window.location.href : '',
    });

    isSubmittingRef.current = false;

    if (!result.success) {
      if (result.errors) {
        setErrors((prev) => ({ ...prev, ...result.errors }));
      }
      setSubmission({
        status: 'error',
        message: result.message || 'Unable to submit your enquiry. Please try again.',
      });
      return;
    }

    lastSubmittedSignatureRef.current = { signature, timestamp: Date.now() };
    setSubmission({
      status: 'success',
      referenceId: result.referenceId,
      submittedName: cleanName,
      attributionCaptured: result.attributionCaptured || attribution,
      message: result.message || 'Thank you! Your enquiry has been received.',
    });
    setValues(INITIAL_VALUES);
    setTouched({ name: false, phone: false, budget: false, consent: false });
    setErrors({});
  };

  const resetForm = () => {
    setSubmission({ status: 'idle' });
  };

  return (
    <section
      id="enquire"
      aria-labelledby="enquire-heading"
      className="relative overflow-hidden bg-forest py-20 sm:py-24 lg:py-32"
    >
      {/* Subtle architectural background grid accent */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #d4b47c 1px, transparent 1px), linear-gradient(to bottom, #d4b47c 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial value proposition */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Register Interest"
              title="Take the First Step Towards Your Dream Home"
              description="Interested in owning a residential plot in Aliganj? Share your details and our team will get in touch with you."
              theme="dark"
              titleId="enquire-heading"
            />

            <div className="mt-8 space-y-5 border-t border-cream/15 pt-7">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-light/35 bg-forest-deep/60 text-gold-light">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-cream">Indicative Starting Price</p>
                  <p className="mt-0.5 text-sm text-cream/75">
                    {PROJECT_INFO.priceFrom} onwards · {PROJECT_INFO.plotSizes} (placeholder)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-light/35 bg-forest-deep/60 text-gold-light">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-cream">Direct Enquiry Response</p>
                  <p className="mt-0.5 text-sm text-cream/75">
                    Share your preferred budget to receive relevant availability updates once
                    confirmed.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-light/35 bg-forest-deep/60 text-gold-light">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-cream">Respecting Your Privacy</p>
                  <p className="mt-0.5 text-sm text-cream/75">
                    Your details are used solely to respond to this property enquiry.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div
              className="rounded-2xl border border-sand/60 bg-cream p-6 sm:p-9 lg:p-10"
              style={{ boxShadow: '0 32px 70px -24px rgba(5, 16, 11, 0.55)' }}
            >
              {submission.status === 'success' ? (
                <div role="status" aria-live="polite" className="py-6 text-center sm:py-10">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage text-forest">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-serif text-3xl font-medium text-forest">
                    Thank You, {submission.submittedName}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-muted">
                    {submission.message} Our team will contact you shortly regarding residential plot
                    options in Aliganj, Lucknow.
                  </p>

                  {submission.referenceId && (
                    <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-sand bg-ivory px-4 py-2 text-xs text-charcoal">
                      <span className="text-slate-muted">Enquiry Reference:</span>
                      <span className="font-mono font-semibold text-forest">
                        {submission.referenceId}
                      </span>
                    </div>
                  )}

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="cursor-pointer rounded-full border border-forest px-6 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-7 border-b border-sand pb-5">
                    <h3 className="font-serif text-[1.75rem] font-medium leading-tight text-forest sm:text-[2rem]">
                      Enquire About Availability
                    </h3>
                    <p className="mt-1 text-sm text-slate-muted">
                      All fields marked with <span className="text-red-700">*</span> are required.
                    </p>
                  </div>

                  {/* Honeypot field for spam bots — hidden from human users & screen readers */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="company_website">Website</label>
                    <input
                      id="company_website"
                      name="company_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="space-y-5">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                      >
                        Full Name <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g., Aarav Verma"
                        required
                        disabled={submission.status === 'submitting'}
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        onBlur={() => handleBlur('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                        className={`w-full rounded-xl border bg-ivory px-4 py-3.5 text-[15px] text-charcoal placeholder:text-slate-muted/55 transition-colors focus:border-forest focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
                          errors.name ? 'border-red-600' : 'border-sand'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="enquiry-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                      >
                        Mobile Number <span className="text-red-700">*</span>
                      </label>
                      <div className="relative flex">
                        <span
                          className="inline-flex shrink-0 items-center rounded-l-xl border border-r-0 border-sand bg-limestone px-3.5 text-sm font-medium text-forest"
                          aria-hidden="true"
                        >
                          +91
                        </span>
                        <input
                          id="enquiry-phone"
                          name="phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel"
                          placeholder="10-digit Indian mobile number"
                          required
                          disabled={submission.status === 'submitting'}
                          value={values.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          onBlur={() => handleBlur('phone')}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? 'enquiry-phone-error' : 'enquiry-phone-hint'
                          }
                          className={`w-full rounded-r-xl border bg-ivory px-4 py-3.5 text-[15px] text-charcoal placeholder:text-slate-muted/55 transition-colors focus:border-forest focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
                            errors.phone ? 'border-red-600' : 'border-sand'
                          }`}
                        />
                      </div>
                      {errors.phone ? (
                        <p
                          id="enquiry-phone-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      ) : (
                        <p id="enquiry-phone-hint" className="mt-1.5 text-xs text-slate-muted">
                          Enter a valid 10-digit mobile number (optional +91 prefix accepted).
                        </p>
                      )}
                    </div>

                    {/* Budget Dropdown */}
                    <div>
                      <label
                        htmlFor="enquiry-budget"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                      >
                        Preferred Budget <span className="text-red-700">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="enquiry-budget"
                          name="budget"
                          required
                          disabled={submission.status === 'submitting'}
                          value={values.budget}
                          onChange={(e) =>
                            handleFieldChange('budget', e.target.value as BudgetOptionValue | '')
                          }
                          onBlur={() => handleBlur('budget')}
                          aria-invalid={Boolean(errors.budget)}
                          aria-describedby={errors.budget ? 'enquiry-budget-error' : undefined}
                          className={`w-full appearance-none rounded-xl border bg-ivory px-4 py-3.5 pr-11 text-[15px] transition-colors focus:border-forest focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
                            values.budget ? 'text-charcoal' : 'text-slate-muted/75'
                          } ${errors.budget ? 'border-red-600' : 'border-sand'}`}
                        >
                          <option value="">Select your budget range</option>
                          {BUDGET_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-forest"
                          aria-hidden="true"
                        />
                      </div>
                      {errors.budget && (
                        <p
                          id="enquiry-budget-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.budget}</span>
                        </p>
                      )}
                    </div>

                    {/* Consent Checkbox */}
                    <div className="pt-1">
                      <label
                        htmlFor="enquiry-consent"
                        className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-charcoal"
                      >
                        <input
                          id="enquiry-consent"
                          name="consent"
                          type="checkbox"
                          required
                          disabled={submission.status === 'submitting'}
                          checked={values.consent}
                          onChange={(e) => handleFieldChange('consent', e.target.checked)}
                          onBlur={() => handleBlur('consent')}
                          aria-invalid={Boolean(errors.consent)}
                          aria-describedby={errors.consent ? 'enquiry-consent-error' : undefined}
                          className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-sand accent-forest"
                        />
                        <span>
                          I agree to be contacted regarding this property enquiry.{' '}
                          <span className="text-red-700">*</span>
                        </span>
                      </label>
                      {errors.consent && (
                        <p
                          id="enquiry-consent-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 pl-7 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.consent}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Form-level Submission Error Banner */}
                  {submission.status === 'error' && submission.message && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="mt-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                      <span>{submission.message}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submission.status === 'submitting'}
                    className="mt-7 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-forest px-7 py-4 text-sm font-semibold tracking-[0.04em] text-cream transition-all duration-200 hover:bg-forest-hover disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submission.status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Submitting Enquiry...</span>
                      </>
                    ) : (
                      <span>Submit Enquiry</span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
