/* Mounts the page from window.SITE (content.js). It runs before the kit's module scripts (system.js,
   motion.js, layout.js, diagrams), so they find the finished markup: the nav sheet, hovers, the hero's
   entrance, the moment and the diagram are theirs. */
(function () {
  "use strict";

  const { S, doc, isSet, header, footer, home, testimonials, caseStudy, writingPage, initContact } = window.UI;

  function personSchema() {
    const p = S.person;
    const data = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: p.name,
      jobTitle: p.jobTitle,
      address: { "@type": "PostalAddress", addressLocality: "Indore", addressCountry: "IN" }
    };
    if (isSet(p.linkedin)) data.sameAs = [p.linkedin];
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.textContent = JSON.stringify(data);
    document.head.appendChild(el);
  }

  function fill(el, html) {
    if (el) el.innerHTML = html;
  }

  function mountHome() {
    Object.entries(home).forEach(([key, fn]) => fill(document.querySelector(`[data-render="${key}"]`), fn()));
    const tSec = document.querySelector('[data-render="testimonials"]');
    if (tSec && S.settings.SHOW_TESTIMONIALS) {
      tSec.hidden = false;
      fill(tSec, testimonials());
    }
    personSchema();
  }

  /* the top bar's local time, e.g. "Indore · 14:32 IST" */
  function clock() {
    const el = document.querySelector("[data-clock]");
    if (!el) return;
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const tick = () => { el.textContent = `${S.person.city} · ${fmt.format(new Date())} IST`; };
    tick();
    setInterval(tick, 30000);
  }

  fill(document.querySelector("header.nav"), header());
  const foot = document.querySelector("footer.closing");
  fill(foot, footer());
  if (foot) initContact(foot);
  clock();

  const page = doc.dataset.page;
  const main = document.querySelector("main");
  if (page === "home") mountHome();
  if (page === "case") fill(main, caseStudy(main.dataset.case));
  if (page === "writing") fill(main, writingPage());
})();
