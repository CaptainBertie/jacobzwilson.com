// Contact API: returns the phone number only after a Cloudflare Turnstile check passes.
// Env (set in Railway, never in git): PHONE, TURNSTILE_SECRET, ALLOWED_ORIGINS (comma list), PORT.
const http = require("http");

const PHONE = process.env.PHONE || "";
const SECRET = process.env.TURNSTILE_SECRET || "";
const ORIGINS = (process.env.ALLOWED_ORIGINS || "https://jacobzwilson.com,https://dev.jacobzwilson.com")
  .split(",").map((s) => s.trim()).filter(Boolean);

// Simple per-IP limit: 10 requests per 10 minutes.
const hits = new Map();
const limited = (ip) => {
  const now = Date.now(), w = (hits.get(ip) || []).filter((t) => now - t < 600000);
  w.push(now); hits.set(ip, w);
  return w.length > 10;
};
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (v.every((t) => now - t >= 600000)) hits.delete(k); }, 600000).unref();

const send = (res, code, body, origin) => {
  const h = { "Content-Type": "application/json", "Cache-Control": "no-store" };
  if (origin) Object.assign(h, { "Access-Control-Allow-Origin": origin, "Vary": "Origin",
    "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" });
  res.writeHead(code, h); res.end(body == null ? "" : JSON.stringify(body));
};

http.createServer((req, res) => {
  const origin = ORIGINS.includes(req.headers.origin) ? req.headers.origin : null;
  if (req.url === "/health") return send(res, 200, { ok: true });
  if (req.url !== "/phone") return send(res, 404, { error: "not found" }, origin);
  if (req.method === "OPTIONS") return send(res, origin ? 204 : 403, null, origin);
  if (req.method !== "POST" || !origin) return send(res, 403, { error: "forbidden" }, origin);
  const ip = (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
  if (limited(ip)) return send(res, 429, { error: "slow down" }, origin);

  let raw = "";
  req.on("data", (c) => { raw += c; if (raw.length > 4096) req.destroy(); });
  req.on("end", async () => {
    try {
      const { token } = JSON.parse(raw || "{}");
      if (!token || !SECRET || !PHONE) return send(res, 400, { error: "bad request" }, origin);
      const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: new URLSearchParams({ secret: SECRET, response: token, remoteip: ip }),
      });
      const v = await r.json();
      if (!v.success) return send(res, 403, { error: "check failed" }, origin);
      send(res, 200, { phone: PHONE }, origin);
    } catch { send(res, 500, { error: "error" }, origin); }
  });
}).listen(process.env.PORT || 8080);
