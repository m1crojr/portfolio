/* The header and footer.closing, in the kit's markup (system.css: nav--centre, footer-columns, close--type). */
(function () {
  "use strict";

  const { S, ROOT, doc, esc, t, isSet, caseUrl, mailto } = window.UI;
  const home = doc.dataset.page === "home";
  const at = (id) => (home ? `#${id}` : `${ROOT}index.html#${id}`);
  const chev = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const arrow = '<svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path class="m-arrow__stem" d="M1 6h8"/><path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"/></svg>';
  const resume = `${ROOT}${S.settings.resume}`;

  function workMenu() {
    const items = S.caseStudies
      .map((c) => `<a href="${caseUrl(c)}">${esc(c.title)}<span>${esc(c.headline)}</span></a>`)
      .join("");
    return `<div class="nav__menu"><div class="wrap grid">
      <div class="menu-col span-6"><p class="t-label">Case studies</p>${items}</div>
      <div class="menu-col span-3 start-8"><p class="t-label">On this page</p>
        <a href="${at("work")}">Selected work<span>${esc(S.work.intro)}</span></a>
        <a href="${at("services")}">${esc(S.services.title)}<span>Strategy, SEO, editorial operations</span></a>
        <a href="${at("built")}">${esc(S.built.title)}<span>${esc(S.built.intro)}</span></a>
      </div></div></div>`;
  }

  /* the small avatar: the sketch, else the headshot, else the initials */
  function avatar() {
    const p = S.person;
    const src = isSet(p.sketch) ? p.sketch : isSet(p.headshot) ? p.headshot : null;
    const initials = p.name.split(" ").map((w) => w[0]).join("");
    return src
      ? `<span class="brand__av"><img src="${ROOT}${esc(src)}" alt="" width="36" height="36"></span>`
      : `<span class="brand__av" aria-hidden="true">${esc(initials)}</span>`;
  }

  const download = '<svg class="dl" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function header() {
    const p = S.person;
    return `<div class="wrap nav__bar">
    <a class="skip-link" href="#top">Skip to content</a>
    <a class="nav__logo brand" href="${home ? "#top" : `${ROOT}index.html`}">${avatar()}<span class="brand__txt"><span class="brand__name">${esc(p.name)}</span><span class="brand__role">${esc(p.role)}</span></span></a>
    <nav class="nav__links" aria-label="Main">
      <div class="nav__item"><a class="nav__link" href="${at("top")}">Home</a></div>
      <div class="nav__item"><a class="nav__link" href="${at("work")}">Work ${chev}</a>${workMenu()}</div>
      <div class="nav__item"><a class="nav__link" href="${at("built")}">Projects</a></div>
      <div class="nav__item"><a class="nav__link" href="${at("about")}">About</a></div>
      <div class="nav__item nav__item--resume"><a class="nav__link" href="${resume}" target="_blank" rel="noopener">Resume</a><a class="nav__dl" href="${resume}" download aria-label="Download resume (PDF)">${download}</a></div>
    </nav>
    <div class="nav__actions"><span class="nav__time t-label" data-clock>${esc(p.city)}</span><a class="btn btn--primary" href="#contact">Contact me${arrow}</a></div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>
  </div>`;
  }

  function contactLinks() {
    const p = S.person;
    const mail = mailto();
    const email = mail ? `<a class="link" href="${esc(mail)}">${esc(p.email)}</a>` : `<span class="ph-line">Email: ${t(p.email)}</span>`;
    const li = isSet(p.linkedin)
      ? `<a class="link" href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`
      : `<span class="ph-line">LinkedIn: ${t(p.linkedin)}</span>`;
    const phone = p.phone.show ? `<span>${t(p.phone.value)}</span>` : "";
    return `<div class="close__links">${email}${li}${phone}</div>`;
  }

  function footer() {
    const c = S.contact;
    const mail = mailto();
    const cases = S.caseStudies.map((x) => `<li><a href="${caseUrl(x)}">${esc(x.title)}</a></li>`).join("");
    const brands = S.writing.groups.map((g) => `<li><a href="${ROOT}writing.html#${g.site.replace(/\W+/g, "-")}">${esc(g.brand)}</a></li>`).join("");
    const p = S.person;
    const li = isSet(p.linkedin) ? `<li><a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>` : `<li>${t("[LINKEDIN]")}</li>`;
    const em = mail ? `<li><a href="${esc(mail)}">Email</a></li>` : `<li>${t("[EMAIL]")}</li>`;
    return `<div class="wrap">
    <div class="closing__cta close--type">
      <div class="section-head">
        <h2 id="close-h">${esc(c.title)}</h2>
        <p>${esc(c.line)}</p>
      </div>
      ${window.UI.contactFlow()}
      ${contactLinks()}
    </div>
    <div class="closing__links">
      <div class="grid">
        <div class="span-4 stack-4">
          <a class="nav__logo" href="${home ? "#top" : `${ROOT}index.html`}">${esc(p.name)}</a>
          <p class="footer__lede">${esc(S.hero.eyebrow)}</p>
        </div>
        <div class="span-4 footer__col"><h3>Work</h3><ul>${cases}</ul></div>
        <div class="span-2 footer__col"><h3>Writing</h3><ul>${brands}</ul></div>
        <div class="span-2 footer__col"><h3>More</h3><ul><li><a href="${resume}" target="_blank" rel="noopener">Resume</a></li><li><a href="${resume}" download>Download resume</a></li>${li}${em}</ul></div>
      </div>
      <div class="footer__legal"><span>&copy; 2026 ${esc(p.name)} &middot; Built and hosted on GitHub Pages &middot; ${isSet(p.linkedin) ? `<a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : t("[LINKEDIN]")} &middot; ${mail ? `<a href="${esc(mail)}">Email</a>` : t("[EMAIL]")}</span></div>
    </div>
  </div>`;
  }

  Object.assign(window.UI, { header, footer, arrow, at, resume });
})();
