/* WCA International Logistics LLC — site interactions */
(() => {
  "use strict";
  const d = document, $ = (s, r = d) => r.querySelector(s), $$ = (s, r = d) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  d.documentElement.classList.add("js");

  /* ---------- nav ---------- */
  const tog = $(".nav-toggle"), nav = $("#site-nav");
  if (tog && nav) {
    const set = (o) => { tog.setAttribute("aria-expanded", String(o)); tog.setAttribute("aria-label", o ? "Close menu" : "Open menu"); nav.classList.toggle("open", o); };
    tog.addEventListener("click", () => set(tog.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    d.addEventListener("keydown", (e) => { if (e.key === "Escape" && tog.getAttribute("aria-expanded") === "true") { set(false); tog.focus(); } });
    // active section highlight
    const links = $$('.nav a[href^="/#"]:not(.btn)');
    const secs = links.map((a) => d.getElementById(a.getAttribute("href").slice(2))).filter(Boolean);
    if (secs.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "/#" + en.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
      secs.forEach((s) => io.observe(s));
    }
  }

  /* ---------- reveal ---------- */
  const rv = $$(".rv");
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    rv.forEach((el) => io.observe(el));
  } else rv.forEach((el) => el.classList.add("in"));

  /* ---------- process line ---------- */
  const proc = $("[data-proc]");
  if (proc && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { proc.style.setProperty("--p", "1"); io.disconnect(); } }, { threshold: .3 });
    io.observe(proc);
  }

  /* ---------- hero particle network ---------- */
  const cv = $("#net");
  if (cv && cv.getContext) {
    const ctx = cv.getContext("2d"); let W = 0, H = 0, dpr = 1, pts = [], raf = 0, visible = true;
    const mouse = { x: -9999, y: -9999 };
    const fine = matchMedia("(pointer: fine)").matches;
    const size = () => {
      const r = cv.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(110, (W * H) / 14000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .8, c: Math.random() < .12 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const L = 130;
      for (const p of pts) {
        if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
        if (fine) { const dx = p.x - mouse.x, dy = p.y - mouse.y, dd = dx * dx + dy * dy; if (dd < 22000 && dd > 1) { const f = (22000 - dd) / 22000 * .9; p.x += dx / Math.sqrt(dd) * f; p.y += dy / Math.sqrt(dd) * f; } }
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], dx = a.x - b.x, dy = a.y - b.y, dist = Math.hypot(dx, dy);
        if (dist < L) { ctx.strokeStyle = `rgba(37,99,235,${(1 - dist / L) * .45})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      if (fine && mouse.x > -1000) for (const p of pts) {
        const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dist < 190) { ctx.strokeStyle = `rgba(6,182,212,${(1 - dist / 190) * .7})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      }
      for (const p of pts) { ctx.fillStyle = p.c ? "#10B981" : "rgba(6,182,212,.85)"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }
    };
    const loop = () => { draw(); raf = visible && !reduce ? requestAnimationFrame(loop) : 0; };
    size(); loop();
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { size(); if (!raf) draw(); }, 150); });
    if (fine) {
      const hero = cv.parentElement;
      hero.addEventListener("pointermove", (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; if (reduce) draw(); });
      hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; if (reduce) draw(); });
    }
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && !raf && !reduce) loop(); }).observe(cv);
    d.addEventListener("visibilitychange", () => { visible = !d.hidden; if (visible && !raf && !reduce) loop(); });
  }

  /* ---------- hero tilt ---------- */
  const tilt = $("[data-tilt]");
  if (tilt && !reduce && matchMedia("(pointer: fine)").matches) {
    const host = tilt.closest(".hero");
    host.addEventListener("pointermove", (e) => { const r = host.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; tilt.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`; });
    host.addEventListener("pointerleave", () => { tilt.style.transform = ""; });
  }

  /* ---------- hero flow pulse ---------- */
  const hf = $$("[data-heroflow] .node");
  if (hf.length && !reduce) { let k = 0; hf[0].classList.add("on"); setInterval(() => { hf[k].classList.remove("on"); k = (k + 1) % hf.length; hf[k].classList.add("on"); }, 1400); }

  /* ---------- automation lab ---------- */
  const WF = {
    po: ["Purchase Orders", [
      ["PO email received", "PDF order from a supplier arrives in the purchasing inbox."], ["Fields checked", "Supplier, items, quantities and totals validated against the catalog."],
      ["Cost center assigned", "Rules and AI classify the order by category and budget."], ["Manager approves", "Orders above the threshold wait for a manager's approval."],
      ["ERP record created", "The approved order is synced to the ERP with a full log."], ["Supplier confirmed", "Confirmation sent and the team notified in chat."]]],
    support: ["Customer Support", [
      ["Message received", "A customer request arrives by email or web form."], ["Customer matched", "Sender matched to the CRM record and open orders."],
      ["Intent classified", "AI tags the topic and urgency and drafts a reply."], ["Agent reviews", "A support agent reviews the draft before it is sent."],
      ["Ticket updated", "CRM and helpdesk updated with the conversation."], ["Reply sent", "Customer receives the answer; SLA timer closed."]]],
    invoice: ["Invoicing", [
      ["Order completed", "A delivered order triggers the billing workflow."], ["Data verified", "Prices, taxes and customer details checked."],
      ["Invoice drafted", "Rules apply terms and generate the invoice document."], ["Finance approves", "Finance reviews invoices above the set amount."],
      ["Accounting synced", "Invoice posted to the accounting system."], ["Invoice delivered", "PDF emailed to the client with a payment reminder schedule."]]],
    sales: ["Sales Follow-Up", [
      ["Lead captured", "A new inquiry arrives from the website form."], ["Duplicates checked", "Contact deduplicated and enriched in the CRM."],
      ["Lead scored", "Rules and AI estimate fit and suggest next steps."], ["Rep confirms", "The sales rep confirms owner and priority."],
      ["Tasks scheduled", "Follow-up tasks and reminders created in the CRM."], ["Sequence started", "Personalized follow-up emails queued for review."]]],
    onboard: ["Client Onboarding", [
      ["Contract signed", "A signed agreement starts the onboarding flow."], ["Checklist built", "Required documents and steps listed by service type."],
      ["Documents reviewed", "AI checks submitted files for completeness."], ["Lead approves", "The account lead approves the onboarding package."],
      ["Workspace created", "Client folders, CRM stage and project board set up."], ["Welcome sent", "Welcome email with next steps and meeting link."]]],
    report: ["Reporting", [
      ["Schedule triggers", "Every Monday at 7:00 the report workflow starts."], ["Data pulled", "Sales, orders and support data collected via APIs."],
      ["Insights drafted", "Rules compute KPIs; AI summarizes key changes."], ["Owner reviews", "Operations lead reviews the summary."],
      ["Dashboard updated", "Figures pushed to the shared dashboard."], ["Report delivered", "PDF and highlights sent to the leadership channel."]]],
  };
  const lab = $("[data-lab]");
  if (lab) {
    const tabs = $$("[data-wf]", lab), steps = $$(".step", lab), bar = $("[data-lab-bar]", lab), pb = bar.parentElement, log = $("[data-lab-log]", lab),
      title = $("[data-lab-title]", lab), next = $("[data-lab-next]", lab), auto = $("[data-lab-auto]", lab), reset = $("[data-lab-reset]", lab), panel = $("#lab-run");
    let wf = "po", n = 0, timer = 0;
    const render = () => {
      const [name, data] = WF[wf]; title.textContent = name;
      steps.forEach((s, i) => { $("[data-sb]", s).textContent = data[i][0]; $("[data-sp]", s).textContent = data[i][1]; s.classList.toggle("done", i < n - 1 || (n === 6 && i === 5)); s.classList.toggle("current", i === n - 1 && n < 6); });
      bar.style.width = (n / 6 * 100) + "%"; pb.setAttribute("aria-valuenow", String(n));
      next.disabled = n >= 6; $("span", next).textContent = n >= 6 ? "Completed" : (n === 0 ? "Run first step" : "Run next step");
    };
    const stopAuto = () => { clearInterval(timer); timer = 0; auto.setAttribute("aria-pressed", "false"); $("span", auto).textContent = "Autoplay"; $("use", auto).setAttribute("href", "#i-play"); };
    const step = () => {
      if (n >= 6) { stopAuto(); return; }
      n++; render(); const s = WF[wf][1][n - 1];
      log.innerHTML = ""; const t = d.createElement("span"); t.textContent = `[${String(n).padStart(2, "0")}/06] `; log.append(t, `${s[0]} — ${s[1]}`);
      if (n === 6) { const ok = d.createElement("span"); ok.textContent = "  ✓ workflow completed"; log.append(ok); stopAuto(); }
    };
    const resetAll = () => { stopAuto(); n = 0; render(); log.textContent = "Ready. Press “Run first step” to start the workflow."; };
    next.addEventListener("click", step);
    reset.addEventListener("click", resetAll);
    auto.addEventListener("click", () => {
      if (timer) return stopAuto();
      if (n >= 6) { n = 0; render(); }
      auto.setAttribute("aria-pressed", "true"); $("span", auto).textContent = "Pause"; $("use", auto).setAttribute("href", "#i-pause");
      step(); timer = setInterval(step, reduce ? 2600 : 1600);
    });
    const select = (b, focus) => {
      tabs.forEach((x) => { const on = x === b; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; });
      if (focus) b.focus(); wf = b.dataset.wf; panel.setAttribute("aria-labelledby", b.id); resetAll();
    };
    tabs.forEach((b, i) => {
      b.addEventListener("click", () => select(b));
      b.addEventListener("keydown", (e) => {
        const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!k) return;
        e.preventDefault(); select(tabs[(i + k + tabs.length) % tabs.length], true);
      });
    });
    render();
  }

  /* ---------- scripted assistant ---------- */
  const chat = $("[data-chat]");
  if (chat) {
    const msgs = $("[data-msgs]", chat);
    const A = {
      po: ["Status of PO-1048?", "PO-1048 (sample data) was received this morning, validated against the catalog and approved by the purchasing manager. It is synced to the ERP and the supplier confirmation was sent at 10:42."],
      invoice: ["Invoices pending approval?", "There are 3 sample invoices waiting for approval: INV-2208 has a total that does not match its purchase order and needs review; INV-2210 and INV-2211 are within limits and ready for the finance lead."],
      summary: ["Summarize today's requests", "Today's sample queue: 14 requests. 8 order-status questions answered automatically, 4 billing updates drafted for review, and 2 damaged-item reports escalated to the support team."],
    };
    const add = (cls, text) => { const m = d.createElement("div"); m.className = "msg " + cls; m.textContent = text; msgs.append(m); msgs.scrollTop = msgs.scrollHeight; return m; };
    let busy = false;
    $$("[data-q]", chat).forEach((b) => b.addEventListener("click", () => {
      if (busy) return; busy = true; const [q, a] = A[b.dataset.q];
      add("user", q); const t = add("bot typing", "assistant is typing…");
      setTimeout(() => { t.remove(); add("bot", a); busy = false; }, reduce ? 200 : 900);
    }));
  }

  /* ---------- value calculator ---------- */
  const calc = $("[data-calc]");
  if (calc) {
    const nf = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
    const money = (v) => (v < 0 ? "−$" : "$") + nf.format(Math.abs(Math.round(v)));
    const out = (k, v) => { $(`[data-r="${k}"]`).textContent = v; };
    const limits = { pct: 100, wks: 52 };
    const run = () => {
      const v = {}; let bad = false;
      ["emp", "hrs", "wks", "pct", "cost", "auto"].forEach((k) => {
        const el = calc.elements[k], raw = el.value.trim(), x = Number(raw), err = $(`[data-kerr="${k}"]`, calc);
        let msg = "";
        if (raw === "" || !isFinite(x)) msg = "Enter a number.";
        else if (x < 0) msg = "Use a value of 0 or more.";
        else if (limits[k] && x > limits[k]) msg = `Use a value up to ${limits[k]}.`;
        err.textContent = msg; el.setAttribute("aria-invalid", msg ? "true" : "false");
        if (msg) bad = true; v[k] = x;
      });
      if (bad) { ["hours", "released", "gross", "cost", "net"].forEach((k) => out(k, "—")); $('[data-r="net"]').classList.remove("neg"); return; }
      const hours = v.emp * v.hrs * v.wks, released = hours * v.pct / 100, gross = released * v.cost, net = gross - v.auto;
      out("hours", nf.format(hours) + " h"); out("released", nf.format(released) + " h"); out("gross", money(gross)); out("cost", money(v.auto)); out("net", money(net));
      $('[data-r="net"]').classList.toggle("neg", net < 0);
    };
    calc.addEventListener("input", run); calc.addEventListener("submit", (e) => e.preventDefault()); run();
  }

  /* ---------- service buttons prefill ---------- */
  $$("[data-service]").forEach((a) => a.addEventListener("click", () => { const s = $("#c-service"); if (s) s.value = a.dataset.service; }));

  /* ---------- contact form ---------- */
  const form = $("#contact-form");
  if (form) {
    const started = Date.now();
    const st = $("#form-status"), btn = $("#submit-btn");
    const MSG = { name: "Please enter your full name.", company: "Please enter your company name.", email: "Please enter a valid business email address.", service: "Please select a service.", description: "Please describe your project (at least 20 characters).", consent: "Please accept the Privacy Policy to send your request.", websiteUrl: "Please enter a valid URL, starting with https://." };
    const showErr = (k, m) => { const e = $("#e-" + k); if (e) e.textContent = m || ""; const f = form.elements[k]; if (f) f.setAttribute("aria-invalid", m ? "true" : "false"); };
    const check = () => {
      const f = form.elements, err = {};
      if (f.name.value.trim().length < 2) err.name = MSG.name;
      if (f.company.value.trim().length < 2) err.company = MSG.company;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim())) err.email = MSG.email;
      if (!f.service.value) err.service = MSG.service;
      if (f.description.value.trim().length < 20) err.description = MSG.description;
      if (f.websiteUrl.value.trim() && !/^https?:\/\/[^\s.]+\.[^\s]{2,}$/i.test(f.websiteUrl.value.trim())) err.websiteUrl = MSG.websiteUrl;
      if (!f.consent.checked) err.consent = MSG.consent;
      ["name", "company", "email", "service", "description", "websiteUrl", "consent"].forEach((k) => showErr(k, err[k]));
      return err;
    };
    const status = (ok, html) => { st.hidden = false; st.className = "status " + (ok ? "ok" : "bad"); st.innerHTML = html; };
    form.addEventListener("submit", async (e) => {
      e.preventDefault(); st.hidden = true;
      const err = check(), keys = Object.keys(err);
      if (keys.length) { const first = form.elements[keys[0]]; if (first) first.focus(); return; }
      const f = form.elements;
      const body = { name: f.name.value, company: f.company.value, email: f.email.value, service: f.service.value, description: f.description.value, country: f.country.value, websiteUrl: f.websiteUrl.value,
        industry: f.industry.value, budget: f.budget.value, systems: f.systems.value, consent: f.consent.checked, website: f.website.value, started };
      btn.setAttribute("aria-busy", "true");
      try {
        const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        const j = await r.json().catch(() => ({}));
        if (r.ok && j.ok) { status(true, "Thank you. Your request was sent. We will reply by email, usually within two business days."); form.reset(); }
        else if (r.status === 422 && j.errors) { Object.entries(j.errors).forEach(([k, m]) => showErr(k, m)); status(false, "Please review the highlighted fields."); }
        else if (r.status === 429) status(false, "Too many requests. Please wait a few minutes and try again.");
        else status(false, 'The form could not be sent right now. Please email us at <a href="mailto:wcaintlogitecllc@gmail.com">wcaintlogitecllc@gmail.com</a>.');
      } catch { status(false, 'The form could not be sent right now. Please email us at <a href="mailto:wcaintlogitecllc@gmail.com">wcaintlogitecllc@gmail.com</a>.'); }
      btn.removeAttribute("aria-busy");
    });
  }

  /* ---------- cookie notice ---------- */
  const ck = $("#cookie"), KEY = "wca_cookie_choice";
  if (ck) {
    let seen = null; try { seen = localStorage.getItem(KEY); } catch {}
    if (!seen) ck.hidden = false;
    $$("[data-cookie]", ck).forEach((b) => b.addEventListener("click", () => { try { localStorage.setItem(KEY, b.dataset.cookie); } catch {} ck.hidden = true; }));
  }
})();
