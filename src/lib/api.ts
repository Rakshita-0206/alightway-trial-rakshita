import type { EnquiryApiResponse, EnquiryPayload } from '../types/enquiry';

const DEFAULT_ENDPOINT = '/api/enquire';

export function getEnquiryEndpoint(): string {
  const configured = import.meta.env.VITE_ENQUIRY_ENDPOINT;
  if (typeof configured === 'string' && configured.trim().length > 0) {
    return configured.trim();
  }
  return DEFAULT_ENDPOINT;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryApiResponse> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(getEnquiryEndpoint(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => null)) as EnquiryApiResponse | null;

    if (!response.ok) {
      return {
        success: false,
        message:
          data?.message ||
          (response.status === 400
            ? 'Please review your details and try again.'
            : 'Unable to submit your enquiry right now. Please try again shortly.'),
        errors: data?.errors,
      };
    }

    if (!data || data.success !== true) {
      return {
        success: false,
        message: data?.message || 'Unexpected response from server. Please try again.',
      };
    }

    return data;
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return {
        success: false,
        message: 'The request timed out. Please check your connection and try again.',
      };
    }
    return {
      success: false,
      message: 'Network error while submitting your enquiry. Please check your connection and try again.',
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
