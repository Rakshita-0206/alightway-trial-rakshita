import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import crypto from 'node:crypto';

const ALLOWED_BUDGETS = new Set([
  'Below 20 Lakhs',
  '20-30 Lakhs',
  '30-50 Lakhs',
  '50 Lakhs+',
  'Not Decided Yet',
]);

/**
 * Mirrors api/enquire.ts during local `vite dev` / `vite preview`
 * so the enquiry form executes a real HTTP POST round-trip locally.
 */
function localEnquiryApiPlugin(): Plugin {
  const attachMiddleware = (middlewares: {
    use: (
      path: string,
      fn: (
        req: import('node:http').IncomingMessage,
        res: import('node:http').ServerResponse,
        next: () => void,
      ) => void,
    ) => void;
  }) => {
    middlewares.use('/api/enquire', (req, res, next) => {
      if (req.url && req.url !== '/' && !req.url.startsWith('/?')) {
        next();
        return;
      }

      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      if (req.method !== 'POST') {
        res.statusCode = 405;
        res.end(JSON.stringify({ success: false, message: 'Method not allowed.' }));
        return;
      }

      const chunks: Buffer[] = [];
      req.on('data', (chunk: Buffer) => chunks.push(chunk));
      req.on('end', () => {
        try {
          const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}') as Record<string, unknown>;
          const name = typeof body.name === 'string' ? body.name.trim() : '';
          let digits = typeof body.phone === 'string' ? body.phone.replace(/[\s\-().]/g, '') : '';
          if (digits.startsWith('+91')) digits = digits.slice(3);
          else if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
          else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
          const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
          const consent = body.consent === true;

          const errors: Record<string, string> = {};
          if (name.length < 2) errors.name = 'Please enter your full name (at least 2 characters).';
          if (!/^[6-9]\d{9}$/.test(digits)) errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
          if (!ALLOWED_BUDGETS.has(budget)) errors.budget = 'Please select a valid budget range.';
          if (!consent) errors.consent = 'Please confirm your consent to be contacted.';

          if (Object.keys(errors).length > 0) {
            res.statusCode = 400;
            res.end(JSON.stringify({ success: false, message: 'Validation failed.', errors }));
            return;
          }

          const record = {
            referenceId: `AG-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
            name,
            phone: digits,
            budget,
            consent: true,
            utm_source: typeof body.utm_source === 'string' ? body.utm_source.trim() : '',
            utm_campaign: typeof body.utm_campaign === 'string' ? body.utm_campaign.trim() : '',
            utm_content: typeof body.utm_content === 'string' ? body.utm_content.trim() : '',
            fbclid: typeof body.fbclid === 'string' ? body.fbclid.trim() : '',
            submittedAt: new Date().toISOString(),
          };

          console.info('[LOCAL_DEV_ENQUIRY_RECEIVED]', JSON.stringify(record));
          res.statusCode = 200;
          res.end(
            JSON.stringify({
              success: true,
              referenceId: record.referenceId,
              submittedAt: record.submittedAt,
              deliveredVia: ['local-dev-api'],
              attributionCaptured: {
                utm_source: record.utm_source,
                utm_campaign: record.utm_campaign,
                utm_content: record.utm_content,
                fbclid: record.fbclid,
              },
              message: 'Thank you. Your enquiry has been received successfully.',
            }),
          );
        } catch {
          res.statusCode = 400;
          res.end(JSON.stringify({ success: false, message: 'Invalid JSON payload.' }));
        }
      });
    });
  };

  return {
    name: 'local-enquiry-api',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localEnquiryApiPlugin()],
  build: {
    target: 'es2020',
    sourcemap: false,
  },
});
