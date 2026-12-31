/* Contact: fill links from data.js, headshot fallback, copy-email button. */
(() => {
  const S = window.SITE, { icon } = window.JW;
  // "Text me": Turnstile check -> contact-api returns the number -> open a new text message.
  if (S.contactApi && S.turnstileSiteKey) {
    const wrap = document.getElementById("ph-wrap"), a = document.getElementById("ph"), t = document.getElementById("ph-t");
    const box = document.getElementById("ph-check");
    wrap.hidden = false;
    let busy = false;
    const loadTs = () => window.turnstile ? Promise.resolve() : new Promise((ok, no) => {
      const sc = Object.assign(document.createElement("script"),
        { src: "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", async: true, onload: ok, onerror: no });
      document.head.append(sc);
    });
    const fail = () => { busy = false; t.textContent = "Text me (try again)"; box.innerHTML = ""; };
    a.addEventListener("click", async (e) => {
      if (a.href.startsWith("sms:")) return;          // number already fetched: let the link work
      e.preventDefault();
      if (busy) return;
      busy = true; t.textContent = "Checking…";
      try { await loadTs(); } catch { return fail(); }
      window.turnstile.render(box, {
        sitekey: S.turnstileSiteKey, appearance: "interaction-only",
        callback: async (token) => {
          try {
            const r = await fetch(S.contactApi.replace(/\/$/, "") + "/phone", {
              method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token }) });
            if (!r.ok) return fail();
            const { phone } = await r.json();
            a.href = "sms:" + String(phone).replace(/[^\d+]/g, "");
            t.textContent = "Text me"; box.innerHTML = ""; busy = false;
            location.href = a.href;
          } catch { fail(); }
        },
        "error-callback": fail, "expired-callback": fail,
      });
    });
  }
  document.getElementById("gh").href = S.github;
  document.getElementById("li").href = S.linkedin;
  document.getElementById("em").href = "mailto:" + S.email;
  document.getElementById("em-t").textContent = S.email;
  document.querySelectorAll(".go--out").forEach((n) => (n.innerHTML = icon.out));

  const img = document.getElementById("headshot");
  img.onerror = () => { img.onerror = null; img.closest(".headshot").classList.add("is-empty"); img.remove(); };
  img.src = S.headshot;

  const btn = document.getElementById("copy");
  btn.innerHTML = icon.copy;
  btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(S.email); }
    catch { const t = Object.assign(document.createElement("textarea"), { value: S.email }); document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
    btn.innerHTML = icon.check; btn.classList.add("done"); btn.setAttribute("aria-label", "Copied");
    setTimeout(() => { btn.innerHTML = icon.copy; btn.classList.remove("done"); btn.setAttribute("aria-label", "Copy email"); }, 1600);
  });
})();
