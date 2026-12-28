export interface AttributionParams {
  utm_source: string;
  utm_campaign: string;
  utm_content: string;
  fbclid: string;
}

export type BudgetOptionValue =
  | 'Below 20 Lakhs'
  | '20-30 Lakhs'
  | '30-50 Lakhs'
  | '50 Lakhs+'
  | 'Not Decided Yet';

export interface EnquiryFormValues {
  name: string;
  phone: string;
  budget: BudgetOptionValue | '';
  consent: boolean;
}

export interface EnquiryPayload extends AttributionParams {
  name: string;
  phone: string;
  budget: BudgetOptionValue;
  consent: true;
  company_website?: string;
  page_url?: string;
}

export interface ValidationErrors {
  name?: string;
  phone?: string;
  budget?: string;
  consent?: string;
}

export interface EnquiryApiResponse {
  success: boolean;
  referenceId?: string;
  submittedAt?: string;
  deliveredVia?: string[];
  attributionCaptured?: AttributionParams;
  message?: string;
  errors?: ValidationErrors;
}
