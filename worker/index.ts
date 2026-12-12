export interface Env {
  ASSETS: Fetcher;
  QUOTE_WEBHOOK_URL?: string;
}

interface QuotePayload {
  fullName?: string;
  phone?: string;
  cityZip?: string;
  serviceNeeded?: string;
  notes?: string;
  estimatorSummary?: string;
  website?: string; // honeypot
}

const LEGACY_REDIRECTS: Record<string, string> = {
  '/services.html': '/#services',
  '/about.html': '/#about',
  '/contact.html': '/#quote',
  '/special-offer.html': '/#special-offer',
  '/goodyear-pool-service.html': '/#service-areas',
  '/blog.html': '/#green-to-clean',
  '/blog': '/#green-to-clean',
  '/privacy.html': '/#privacy',
};

const VALID_SERVICES = new Set([
  'Weekly Pool Maintenance',
  'Green-to-Clean / Acid Wash',
  'Pump & Filter Repair',
  'One-Time / Post-Party Clean',
]);

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // 301 redirect legacy Weebly paths so existing search links stay intact
    const redirectTarget = LEGACY_REDIRECTS[pathname];
    if (redirectTarget) {
      return Response.redirect(new URL(redirectTarget, url.origin).toString(), 301);
    }

    if (pathname === '/api/health' && request.method === 'GET') {
      return jsonResponse({
        status: 'ok',
        service: 'Mr. Klean Pool Service',
        location: 'Avondale & Goodyear, AZ',
      });
    }

    if (pathname === '/api/quote') {
      if (request.method !== 'POST') {
        return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
      }

      let payload: QuotePayload;
      try {
        payload = (await request.json()) as QuotePayload;
      } catch {
        return jsonResponse({ ok: false, error: 'Invalid JSON request body.' }, 400);
      }

      // Honeypot check
      if (payload.website && payload.website.trim().length > 0) {
        return jsonResponse({ ok: true, referenceId: 'MK-OK' }, 200);
      }

      const fullName = (payload.fullName ?? '').trim();
      const phoneRaw = (payload.phone ?? '').trim();
      const phoneDigits = phoneRaw.replace(/\D/g, '');
      const cityZip = (payload.cityZip ?? '').trim();
      const serviceNeeded = (payload.serviceNeeded ?? '').trim();
      const notes = (payload.notes ?? '').trim().slice(0, 1000);
      const estimatorSummary = (payload.estimatorSummary ?? '').trim().slice(0, 500);

      const fieldErrors: Record<string, string> = {};
      if (fullName.length < 2) {
        fieldErrors.fullName = 'Please enter your full name.';
      }
      if (phoneDigits.length < 10 || phoneDigits.length > 11) {
        fieldErrors.phone = 'Please enter a valid 10-digit phone number.';
      }
      if (cityZip.length < 2) {
        fieldErrors.cityZip = 'Please enter your city or zip code (e.g., Avondale or 85392).';
      }
      if (!VALID_SERVICES.has(serviceNeeded)) {
        fieldErrors.serviceNeeded = 'Please select the service you need.';
      }

      if (Object.keys(fieldErrors).length > 0) {
        return jsonResponse(
          {
            ok: false,
            error: 'Please check the highlighted fields and try again.',
            fieldErrors,
          },
          400
        );
      }

      const referenceId = `MK-${Date.now().toString(36).toUpperCase().slice(-5)}`;
      const submission = {
        referenceId,
        receivedAt: new Date().toISOString(),
        fullName,
        phone: phoneRaw,
        cityZip,
        serviceNeeded,
        notes,
        estimatorSummary,
      };

      // Optional webhook forwarding if configured in Cloudflare Workers secrets
      if (env.QUOTE_WEBHOOK_URL) {
        try {
          await fetch(env.QUOTE_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(submission),
          });
        } catch {
          // Do not block customer confirmation if optional webhook fails
        }
      }

      return jsonResponse({
        ok: true,
        referenceId,
        message: `Thanks, ${fullName.split(' ')[0]}! Blaine has received your ${serviceNeeded.toLowerCase()} request for ${cityZip} and will call or text you shortly. Need urgent help? Call (480) 795-9953 directly.`,
        submission,
      });
    }

    const assetResponse = await env.ASSETS.fetch(request);
    return withSecurityHeaders(assetResponse);
  },
};
