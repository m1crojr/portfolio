/* Mounts the page from window.SITE (content.js) and runs the behaviour. */
(function () {
  "use strict";

  const { S, doc, icon, isSet, header, footer, home, testimonials, caseStudy, writingPage } = window.UI;

  doc.classList.add("js");

  /* ---------- Behaviour ---------- */

  function menu() {
    const btn = document.querySelector(".nav-toggle");
    const nav = document.getElementById("site-nav");
    if (!btn || !nav) return;
    const set = (open) => {
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      btn.innerHTML = open ? icon.close : icon.menu;
      document.body.style.overflow = open ? "hidden" : "";
    };
    btn.addEventListener("click", () => set(!nav.classList.contains("is-open")));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  }

  function scrolled() {
    const head = document.querySelector(".site-header");
    const on = () => head.classList.toggle("is-scrolled", window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
  }

  function reveal() {
    const els = document.querySelectorAll(".reveal, [data-compare]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
  }

  function activeSection() {
    const links = [...document.querySelectorAll('.nav a[href^="#"]')];
    if (!links.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === `#${e.target.id}`));
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) io.observe(s); });
  }

  /* Local time in Indore, shown in the header. */
  function clock() {
    const el = document.querySelector("[data-clock]");
    if (!el) return;
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
    const tick = () => { el.textContent = `Indore · ${fmt.format(new Date())} IST`; };
    tick();
    setInterval(tick, 30000);
  }

  function formSend() {
    const form = document.querySelector("[data-form]");
    if (!form) return;
    const status = form.querySelector("[data-form-status]");
    const email = form.querySelector("#f-email");
    const err = form.querySelector("#f-email-err");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const bad = !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value);
      email.setAttribute("aria-invalid", String(bad));
      err.hidden = !bad;
      if (bad) { email.focus(); status.textContent = "Check the highlighted field."; return; }
      status.textContent = "Sending";
      try {
        const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        status.textContent = "Your message is sent. I reply within two working days.";
      } catch (error) {
        status.textContent = `The message did not send (${error.message}). Please email me instead.`;
      }
    });
  }

  function personSchema() {
    const p = S.person;
    const data = { "@context": "https://schema.org", "@type": "Person", name: p.name, jobTitle: p.jobTitle, address: { "@type": "PostalAddress", addressLocality: "Indore", addressCountry: "IN" } };
    if (isSet(p.linkedin)) data.sameAs = [p.linkedin];
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.textContent = JSON.stringify(data);
    document.head.appendChild(el);
  }

  /* ---------- Mount ---------- */

  function fill(sel, html) {
    const el = document.querySelector(sel);
    if (el) el.innerHTML = html;
  }

  function mountHome() {
    Object.entries(home).forEach(([key, fn]) => fill(`[data-render="${key}"]`, fn()));
    const tSec = document.querySelector('[data-render="testimonials"]');
    if (tSec && S.settings.SHOW_TESTIMONIALS) { tSec.hidden = false; tSec.innerHTML = testimonials(); }
    personSchema();
  }

  fill(".site-header", header());
  fill(".site-footer", footer());

  const page = doc.dataset.page;
  if (page === "home") mountHome();
  if (page === "case") fill("main", caseStudy(document.querySelector("main").dataset.case));
  if (page === "writing") fill("main", writingPage());

  menu();
  scrolled();
  reveal();
  activeSection();
  clock();
  formSend();
})();
