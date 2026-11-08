'use strict';
/* Minimal HTTP toolkit: router with path parameters, JSON bodies with a size limit, cookies, security headers and
   CSRF protection. State-changing requests (POST, PUT, PATCH, DELETE) must carry the header `X-KN-CSRF: 1` (a custom
   header cannot be sent cross-site without a CORS preflight, which this API never grants) and, when the browser sends
   an Origin, it must be this site. The session cookie is also SameSite=Strict. */

class HttpError extends Error {
  constructor(status, code, message, extra) { super(message || code); this.status = status; this.code = code; this.extra = extra; }
}

function parseCookies(header) {
  const out = {};
  String(header || '').split(';').forEach((p) => {
    const i = p.indexOf('='); if (i < 0) return;
    const k = p.slice(0, i).trim(), v = p.slice(i + 1).trim();
    if (k && !(k in out)) { try { out[k] = decodeURIComponent(v); } catch (e) { out[k] = v; } }
  });
  return out;
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > limit) { reject(new HttpError(413, 'too_large', 'Requête trop volumineuse.')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

const SECURITY_HEADERS = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
  'Cross-Origin-Resource-Policy': 'same-origin'
};

function send(res, status, body, headers) {
  const data = body === undefined ? '' : JSON.stringify(body);
  res.writeHead(status, { ...SECURITY_HEADERS, 'Content-Type': 'application/json; charset=utf-8', ...(headers || {}) });
  res.end(data);
}

function createRouter(o) {
  const routes = [];
  const cfg = o.config;
  function add(method, path, handler, opts = {}) {
    const keys = [];
    const re = new RegExp('^' + path.replace(/:([a-zA-Z]+)/g, (_, k) => { keys.push(k); return '([A-Za-z0-9_-]{1,64})'; }) + '$');
    routes.push({ method, re, keys, handler, opts });
  }
  function clientIp(req) {
    if (cfg.trustProxy) { const f = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim(); if (f) return f; }
    return req.socket.remoteAddress || '';
  }
  function isSecure(req) {
    return cfg.cookieSecure === true || (cfg.cookieSecure !== false && cfg.trustProxy && req.headers['x-forwarded-proto'] === 'https');
  }
  function cookieName(req) { return isSecure(req) ? '__Host-kn_sid' : 'kn_sid'; }
  function setSession(req, res, tokenValue, maxAge) {
    const parts = [`${cookieName(req)}=${tokenValue}`, 'Path=/', 'HttpOnly', 'SameSite=Strict', `Max-Age=${maxAge}`];
    if (isSecure(req)) parts.push('Secure');
    res.setHeader('Set-Cookie', parts.join('; '));
  }
  function clearSession(req, res) { res.setHeader('Set-Cookie', `${cookieName(req)}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${isSecure(req) ? '; Secure' : ''}`); }

  async function handle(req, res) {
    const url = new URL(req.url, 'http://x');
    const path = url.pathname.replace(/\/+$/, '') || '/';
    let match = null, allowed = [];
    for (const r of routes) { const m = r.re.exec(path); if (!m) continue; allowed.push(r.method); if (r.method === req.method) { match = { r, m }; break; } }
    try {
      if (!match) throw allowed.length ? new HttpError(405, 'method_not_allowed', 'Méthode non autorisée.') : new HttpError(404, 'not_found', 'Ressource introuvable.');
      const { r, m } = match, params = {};
      r.keys.forEach((k, i) => { params[k] = m[i + 1]; });
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        if (req.headers['x-kn-csrf'] !== '1') throw new HttpError(403, 'csrf', 'Requête refusée (protection CSRF).');
        const origin = req.headers.origin;
        if (origin && origin !== 'null') {
          let host = ''; try { host = new URL(origin).host; } catch (e) { /* bad origin */ }
          /* Same site: the Host seen by the server, or (behind a trusted proxy such as nginx or Netlify) the forwarded
             host, or an origin listed in KN_ALLOWED_ORIGINS (the public address of the site). */
          const fwd = cfg.trustProxy ? String(req.headers['x-forwarded-host'] || '').split(',')[0].trim() : '';
          if (host !== req.headers.host && (!fwd || host !== fwd) && !(cfg.allowedOrigins || []).includes(origin)) throw new HttpError(403, 'origin', 'Origine refusée.');
        }
      }
      let body = {};
      if (req.method === 'POST' || req.method === 'PUT' || req.method === 'PATCH' || req.method === 'DELETE') {
        const raw = await readBody(req, r.opts.bodyLimit || 16 * 1024);
        if (raw) {
          if (!/^application\/json\b/.test(req.headers['content-type'] || '')) throw new HttpError(415, 'json_only', 'Le corps doit être en JSON.');
          try { body = JSON.parse(raw); } catch (e) { throw new HttpError(400, 'bad_json', 'JSON invalide.'); }
          if (!body || typeof body !== 'object' || Array.isArray(body)) throw new HttpError(400, 'bad_json', 'JSON invalide.');
        }
      }
      const cookies = parseCookies(req.headers.cookie);
      const ctx = {
        req, res, params, body, query: url.searchParams, ip: clientIp(req), cookies,
        sessionToken: cookies['__Host-kn_sid'] || cookies.kn_sid || null,
        setSession: (t, maxAge) => setSession(req, res, t, maxAge), clearSession: () => clearSession(req, res)
      };
      if (o.before) await o.before(ctx, r.opts);
      const out = await r.handler(ctx);
      if (!res.headersSent) send(res, out && out.status ? out.status : 200, out && out.status ? out.body : out);
    } catch (e) {
      if (res.headersSent) return;
      if (e instanceof HttpError) {
        const h = e.extra && e.extra.retryAfter ? { 'Retry-After': String(e.extra.retryAfter) } : undefined;
        send(res, e.status, { error: e.code, message: e.message, ...(e.extra || {}) }, h);
      } else {
        if (o.onError) o.onError(e);
        send(res, 500, { error: 'server', message: 'Erreur du serveur.' });
      }
    }
  }
  return { add, handle };
}

module.exports = { HttpError, createRouter, parseCookies, send, SECURITY_HEADERS };
