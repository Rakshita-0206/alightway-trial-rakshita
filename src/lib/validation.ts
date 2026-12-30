import type { BudgetOptionValue, EnquiryFormValues, ValidationErrors } from '../types/enquiry';

export const ALLOWED_BUDGET_VALUES: ReadonlyArray<BudgetOptionValue> = [
  'Below 20 Lakhs',
  '20-30 Lakhs',
  '30-50 Lakhs',
  '50 Lakhs+',
  'Not Decided Yet',
];

/**
 * Normalizes an Indian mobile number input by removing spaces, hyphens, parentheses,
 * and optional +91, 91 (when 12 digits), or leading 0 (when 11 digits) prefixes.
 */
export function normalizeIndianPhone(input: string): string {
  let cleaned = input.replace(/[\s\-().]/g, '');

  if (cleaned.startsWith('+91')) {
    cleaned = cleaned.slice(3);
  } else if (cleaned.length === 12 && cleaned.startsWith('91')) {
    cleaned = cleaned.slice(2);
  } else if (cleaned.length === 11 && cleaned.startsWith('0')) {
    cleaned = cleaned.slice(1);
  }

  return cleaned;
}

export function validateName(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) {
    return 'Please enter your full name.';
  }
  if (trimmed.length < 2) {
    return 'Full name must be at least 2 characters.';
  }
  if (trimmed.length > 100) {
    return 'Full name must be under 100 characters.';
  }
  if (!/[a-zA-Z\u0900-\u097F]/.test(trimmed)) {
    return 'Please enter a valid name containing letters.';
  }
  return undefined;
}

export function validatePhone(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) {
    return 'Please enter your mobile number.';
  }
  if (/[^\d\s+\-().]/.test(trimmed)) {
    return 'Mobile number can only contain digits and an optional +91 prefix.';
  }
  const normalized = normalizeIndianPhone(trimmed);
  if (normalized.length !== 10) {
    return 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (!/^[6-9]\d{9}$/.test(normalized)) {
    return 'Indian mobile numbers must start with 6, 7, 8, or 9.';
  }
  return undefined;
}

export function validateBudget(value: string): string | undefined {
  if (!value) {
    return 'Please select your preferred budget range.';
  }
  if (!ALLOWED_BUDGET_VALUES.includes(value as BudgetOptionValue)) {
    return 'Please choose one of the available budget options.';
  }
  return undefined;
}

export function validateConsent(consent: boolean): string | undefined {
  if (!consent) {
    return 'Please confirm your consent so our team can reach out to you.';
  }
  return undefined;
}

export function validateEnquiryForm(values: EnquiryFormValues): ValidationErrors {
  const errors: ValidationErrors = {};
  const nameErr = validateName(values.name);
  const phoneErr = validatePhone(values.phone);
  const budgetErr = validateBudget(values.budget);
  const consentErr = validateConsent(values.consent);

  if (nameErr) errors.name = nameErr;
  if (phoneErr) errors.phone = phoneErr;
  if (budgetErr) errors.budget = budgetErr;
  if (consentErr) errors.consent = consentErr;

  return errors;
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
