/* Header and footer shared by every page. */
(function () {
  "use strict";

  const { S, doc, ROOT, esc, t, isSet, icon, mailto } = window.UI;

  function brandMark() {
    const p = S.person;
    return p.headshot ? `<img src="${ROOT}${esc(p.headshot)}" alt="" width="68" height="68">` : "JS";
  }

  function navLinks() {
    const here = doc.dataset.page;
    const home = here === "home" ? "" : `${ROOT}index.html`;
    const items = [
      ["Work", `${home}#work`],
      ["Writing", `${ROOT}writing.html`, "writing"],
      ["About", `${home}#about`],
      ["Experience", `${home}#experience`],
      ["Contact", `${home}#contact`]
    ];
    return items
      .map(([name, href, key]) => `<a href="${href}"${key && key === here ? ' aria-current="page"' : ""}>${name}</a>`)
      .join("");
  }

  function header() {
    const resume = `${ROOT}${S.settings.resume}`;
    return `
      <div class="wrap">
        <a class="skip-link" href="#top">Skip to content</a>
        <a class="brand" href="${ROOT}index.html" aria-label="${esc(S.person.name)}, home">
          <span class="brand__mark" aria-hidden="true">${brandMark()}</span>
          <span class="brand__text"><span class="brand__name">${esc(S.person.name)}</span><span class="brand__role">Content Lead · B2B</span></span>
        </a>
        <nav class="nav" id="site-nav" aria-label="Main">
          ${navLinks()}
          <a class="nav__resume" href="${resume}">Download resume</a>
        </nav>
        <div class="header__end">
          <span class="clock" data-clock>Indore, India</span>
          <a class="btn btn--primary" href="${resume}">Resume ${icon.arrow}</a>
          <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">${icon.menu}</button>
        </div>
      </div>`;
  }

  function footCol(title, links) {
    return `<div><p class="mono">${esc(title)}</p><ul>${links.map((l) => `<li>${l}</li>`).join("")}</ul></div>`;
  }

  function footer() {
    const p = S.person;
    const work = S.caseStudies.map((c) => `<a href="${ROOT}work/${c.slug}.html">${esc(c.title)}</a>`);
    const writing = S.writing.groups.map((g) => `<a href="${ROOT}writing.html">${esc(g.brand)}</a>`);
    const more = [
      `<a href="${ROOT}${S.settings.resume}">Resume</a>`,
      isSet(p.linkedin) ? `<a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : t("[LINKEDIN]"),
      mailto() ? `<a href="${esc(mailto())}">Email</a>` : t("[EMAIL]")
    ];
    return `
      <div class="wrap">
        <div class="footer">
          <div><p class="mono">© 2026 ${esc(p.name)}</p><p>Built in Indore. Hosted on GitHub Pages.</p></div>
          ${footCol("Work", work)}
          ${footCol("Writing", writing)}
          ${footCol("More", more)}
        </div>
      </div>`;
  }

  Object.assign(window.UI, { header, footer });
})();
