import type { IncomingMessage, ServerResponse } from 'node:http';
import crypto from 'node:crypto';

const ALLOWED_BUDGETS = new Set([
  'Below 20 Lakhs',
  '20-30 Lakhs',
  '30-50 Lakhs',
  '50 Lakhs+',
  'Not Decided Yet',
]);

interface NormalizedEnquiry {
  referenceId: string;
  name: string;
  phone: string;
  budget: string;
  consent: true;
  utm_source: string;
  utm_campaign: string;
  utm_content: string;
  fbclid: string;
  submittedAt: string;
  pageUrl: string;
}

interface VercelRequest extends IncomingMessage {
  body?: unknown;
  method?: string;
  headers: IncomingMessage['headers'];
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string | string[]) => this;
}

function sanitizeString(value: unknown, maxLen = 250): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function normalizeIndianPhone(raw: unknown): string {
  if (typeof raw !== 'string' && typeof raw !== 'number') return '';
  let digits = String(raw).replace(/[\s\-().]/g, '');
  if (digits.startsWith('+91')) {
    digits = digits.slice(3);
  } else if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits;
}

function parseRequestBody(req: VercelRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body as Record<string, unknown>);
  }
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body);
      return Promise.resolve(typeof parsed === 'object' && parsed !== null ? parsed : {});
    } catch {
      return Promise.resolve({});
    }
  }
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    const MAX_BYTES = 16 * 1024;
    req.on('data', (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        if (!text) return resolve({});
        const parsed = JSON.parse(text);
        resolve(typeof parsed === 'object' && parsed !== null ? parsed : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function generateReferenceId(): string {
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `AG-${token}`;
}

async function forwardToWebhook(webhookUrl: string, payload: NormalizedEnquiry): Promise<void> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Webhook responded with status ${response.status}`);
    }
  } finally {
    clearTimeout(timeout);
  }
}

async function forwardToWeb3Forms(accessKey: string, payload: NormalizedEnquiry): Promise<void> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New Enquiry (${payload.referenceId}) – Aliganj Greens`,
        from_name: 'Aliganj Greens Landing Page',
        ...payload,
      }),
      signal: controller.signal,
    });
    const result = (await response.json().catch(() => ({}))) as { success?: boolean; message?: string };
    if (!response.ok || result.success === false) {
      throw new Error(result.message || `Web3Forms error ${response.status}`);
    }
  } finally {
    clearTimeout(timeout);
  }
}

async function forwardToResend(
  apiKey: string,
  toEmail: string,
  fromEmail: string,
  payload: NormalizedEnquiry,
): Promise<void> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const html = `
      <div style="font-family: Arial, sans-serif; color: #1C1E1C; max-width: 560px;">
        <h2 style="color: #163024; margin-bottom: 4px;">New Residential Plot Enquiry</h2>
        <p style="color: #525750; margin-top: 0;">Reference: <strong>${payload.referenceId}</strong></p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
          <tr><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;"><strong>Full Name</strong></td><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;">${escapeHtml(payload.name)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;"><strong>Mobile</strong></td><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;">${escapeHtml(payload.phone)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;"><strong>Budget</strong></td><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;">${escapeHtml(payload.budget)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;"><strong>Consent</strong></td><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;">Yes</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;"><strong>utm_source</strong></td><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;">${escapeHtml(payload.utm_source || '—')}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;"><strong>utm_campaign</strong></td><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;">${escapeHtml(payload.utm_campaign || '—')}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;"><strong>utm_content</strong></td><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;">${escapeHtml(payload.utm_content || '—')}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;"><strong>fbclid</strong></td><td style="padding: 8px; border-bottom: 1px solid #E6E0D6;">${escapeHtml(payload.fbclid || '—')}</td></tr>
          <tr><td style="padding: 8px;"><strong>Submitted At</strong></td><td style="padding: 8px;">${escapeHtml(payload.submittedAt)}</td></tr>
        </table>
      </div>
    `;

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `New Enquiry (${payload.referenceId}) – ${payload.name}`,
        html,
      }),
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Resend responded with status ${response.status}`);
    }
  } finally {
    clearTimeout(timeout);
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    res.status(405).json({ success: false, message: 'Method not allowed. Use POST.' });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await parseRequestBody(req);
  } catch (err) {
    const code = err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
    res.status(code).json({ success: false, message: 'Invalid request payload.' });
    return;
  }

  // Silent honeypot protection against automated spam bots
  if (sanitizeString(body.company_website).length > 0) {
    res.status(200).json({
      success: true,
      referenceId: generateReferenceId(),
      message: 'Enquiry received.',
    });
    return;
  }

  const name = sanitizeString(body.name, 100);
  const phone = normalizeIndianPhone(body.phone);
  const budget = sanitizeString(body.budget, 40);
  const consent = body.consent === true;

  const errors: Record<string, string> = {};
  if (!name || name.length < 2 || !/[a-zA-Z\u0900-\u097F]/.test(name)) {
    errors.name = 'Please enter a valid full name (at least 2 characters).';
  }
  if (!/^[6-9]\d{9}$/.test(phone)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (!ALLOWED_BUDGETS.has(budget)) {
    errors.budget = 'Please select a valid budget range.';
  }
  if (!consent) {
    errors.consent = 'Please confirm your consent to be contacted.';
  }

  if (Object.keys(errors).length > 0) {
    res.status(400).json({
      success: false,
      message: 'Please correct the highlighted fields and try again.',
      errors,
    });
    return;
  }

  const payload: NormalizedEnquiry = {
    referenceId: generateReferenceId(),
    name,
    phone,
    budget,
    consent: true,
    utm_source: sanitizeString(body.utm_source, 150),
    utm_campaign: sanitizeString(body.utm_campaign, 150),
    utm_content: sanitizeString(body.utm_content, 150),
    fbclid: sanitizeString(body.fbclid, 250),
    submittedAt: new Date().toISOString(),
    pageUrl: sanitizeString(body.page_url, 500),
  };

  // Log structured enquiry event so deployments without external forwarding
  // still capture & expose full lead + UTM/fbclid attribution in Vercel Function Logs.
  console.info('[ALIGANJ_GREENS_ENQUIRY]', JSON.stringify(payload));

  const destinations: string[] = [];
  const deliveryErrors: string[] = [];

  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      await forwardToWebhook(webhookUrl, payload);
      destinations.push('webhook');
    } catch (err) {
      deliveryErrors.push(`webhook: ${err instanceof Error ? err.message : 'failed'}`);
    }
  }

  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (web3FormsKey) {
    try {
      await forwardToWeb3Forms(web3FormsKey, payload);
      destinations.push('web3forms');
    } catch (err) {
      deliveryErrors.push(`web3forms: ${err instanceof Error ? err.message : 'failed'}`);
    }
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const notifyEmail = process.env.LEAD_NOTIFICATION_EMAIL?.trim();
  const fromEmail = process.env.LEAD_FROM_EMAIL?.trim() || 'Aliganj Greens <onboarding@resend.dev>';
  if (resendKey && notifyEmail) {
    try {
      await forwardToResend(resendKey, notifyEmail, fromEmail, payload);
      destinations.push('resend');
    } catch (err) {
      deliveryErrors.push(`resend: ${err instanceof Error ? err.message : 'failed'}`);
    }
  }

  // If external integrations were configured AND all of them failed, report an error
  const hadConfiguredDestination = Boolean(webhookUrl || web3FormsKey || (resendKey && notifyEmail));
  if (hadConfiguredDestination && destinations.length === 0) {
    console.error('[ALIGANJ_GREENS_DELIVERY_FAILED]', JSON.stringify(deliveryErrors));
    res.status(502).json({
      success: false,
      message: 'We could not deliver your enquiry right now. Please try again in a moment.',
    });
    return;
  }

  res.status(200).json({
    success: true,
    referenceId: payload.referenceId,
    submittedAt: payload.submittedAt,
    deliveredVia: destinations.length > 0 ? destinations : ['serverless-log'],
    attributionCaptured: {
      utm_source: payload.utm_source,
      utm_campaign: payload.utm_campaign,
      utm_content: payload.utm_content,
      fbclid: payload.fbclid,
    },
    message: 'Thank you. Your enquiry has been received successfully.',
  });
}
