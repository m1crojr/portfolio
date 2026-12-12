/* Header and footer shared by every page. */
(function () {
  "use strict";

  const { S, doc, ROOT, esc, t, isSet, icon, mailto } = window.UI;

  /* ---------- Shared header and footer ---------- */

  function header() {
    const here = doc.dataset.page;
    const home = here === "home" ? "" : `${ROOT}index.html`;
    const items = [
      ["Work", `${home}#work`],
      ["Writing", `${ROOT}writing.html`, "writing"],
      ["About", `${home}#about`],
      ["Experience", `${home}#experience`],
      ["Contact", `${home}#contact`]
    ];
    const links = items
      .map(([name, href, key]) => `<a href="${href}"${key && key === here ? ' aria-current="page"' : ""}>${name}</a>`)
      .join("");
    return `
      <div class="wrap">
        <a class="skip-link" href="#top">Skip to content</a>
        <a class="brand" href="${ROOT}index.html" aria-label="${esc(S.person.name)}, home">
          <span class="brand__mark" aria-hidden="true">JS</span>${esc(S.person.name)}
        </a>
        <nav class="nav" id="site-nav" aria-label="Main">
          ${links}
          <a class="nav__resume" href="${ROOT}${S.settings.resume}">Download resume</a>
        </nav>
        <a class="btn btn--primary btn--sm" href="${ROOT}${S.settings.resume}">Resume</a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">${icon.menu}</button>
      </div>`;
  }

  function footerLinks() {
    const p = S.person;
    const li = isSet(p.linkedin) ? `<a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : t("[LINKEDIN]");
    const em = mailto() ? `<a href="${esc(mailto())}">Email</a>` : t("[EMAIL]");
    return [li, em];
  }

  function footer() {
    const [li, em] = footerLinks();
    return `
      <div class="wrap">
        <p>© 2026 ${esc(S.person.name)} · Built and hosted on GitHub Pages</p>
        <ul>
          <li>${li}</li>
          <li>${em}</li>
          <li><a class="to-top" href="#top">Back to top ${icon.up}</a></li>
        </ul>
      </div>`;
  }

  Object.assign(window.UI, { header, footer });
})();
