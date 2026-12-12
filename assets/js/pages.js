/* Case study pages and the full writing list. */
(function () {
  "use strict";

  const { S, ROOT, PH, esc, t, visible, caseUrl, icon, label } = window.UI;

  const { readAction } = window.UI;

  /* ---------- Case study page ---------- */

  function factRow(c) {
    return c.facts
      .map((f) => {
        const value = f.confirmed === false ? t(f.placeholder) : esc(f.value);
        return `<li><span>${esc(f.label)}</span>${value}</li>`;
      })
      .join("");
  }

  function didList(c) {
    const items = c.did.filter(visible);
    const confirmed = items.filter((d) => !PH.test(d.text));
    if (!confirmed.length && c.didPlaceholder) {
      return `<p>${t(c.didPlaceholder)}</p>${items.map((d) => `<p>${t(d.text)}</p>`).join("")}`;
    }
    return `<ul class="bullets">${items.map((d) => `<li>${t(d.text)}</li>`).join("")}</ul>`;
  }

  function compareBars(c) {
    if (!c.compare || !c.compare.length) return "";
    const items = c.compare
      .map((m) => {
        const max = Math.max(m.before.value, m.after.value);
        const bar = (side, cls) => {
          const w = Math.max((m[side].value / max) * 100, 1.5).toFixed(1);
          return `<div class="bar ${cls}"><span>${esc(m[side].year)}</span><div class="bar__track"><div class="bar__fill${w < 22 ? " is-tight" : ""}" style="--w:${w}%"><span>${esc(m[side].text)}</span></div></div></div>`;
        };
        return `<div class="compare__item"><p class="compare__label">${esc(m.label)}</p>${bar("before", "bar--before")}${bar("after", "bar--after")}</div>`;
      })
      .join("");
    return `<div class="compare" data-compare>${items}</div>`;
  }

  function resultsBlock(c) {
    const stats = c.stats.length
      ? `<ul class="cs-stats${c.stats.length === 2 ? " cs-stats--2" : ""}" role="list">${c.stats.map((s) => `<li class="stat"><span class="stat__num">${esc(s.value)}</span><span class="stat__label">${esc(s.label)}</span></li>`).join("")}</ul>`
      : "";
    const shots = c.screenshots
      ? `<div class="shots">${c.screenshots.map((s) => (s.src ? `<img src="${ROOT}${esc(s.src)}" alt="${esc(s.alt)}" loading="lazy">` : `<div class="ph-box">${esc(s.placeholder)}</div>`)).join("")}</div>`
      : "";
    const list = c.results.every((r) => PH.test(r))
      ? c.results.map((r) => `<p>${t(r)}</p>`).join("")
      : `<ul class="bullets">${c.results.map((r) => `<li>${t(r)}</li>`).join("")}</ul>`;
    return `${stats}${compareBars(c)}${list}${shots}`;
  }

  function block(title, body) {
    return `<section class="cs-block reveal"><h2>${esc(title)}</h2><div class="cs-block__body">${body}</div></section>`;
  }

  function caseNav(i) {
    const all = S.caseStudies;
    const prev = all[(i - 1 + all.length) % all.length];
    const next = all[(i + 1) % all.length];
    return `
      <nav class="cs-nav" aria-label="More case studies">
        <a href="${caseUrl(prev)}"><span>Previous case study</span><strong>${esc(prev.title)}</strong></a>
        <a href="${caseUrl(next)}"><span>Next case study</span><strong>${esc(next.title)}</strong></a>
      </nav>`;
  }

  function caseStudy(slug) {
    const i = S.caseStudies.findIndex((c) => c.slug === slug);
    const c = S.caseStudies[i];
    const note = c.dataNote ? `<p class="data-note">Data note: ${esc(c.dataNote)}</p>` : "";
    return `
      <div class="wrap">
        <header class="cs-hero" data-enter>
          <ol class="crumb"><li><a href="${ROOT}index.html#work">Work</a></li><li aria-current="page">${esc(c.title)}</li></ol>
          <h1>${esc(c.title)}</h1>
          <p class="lead">${esc(c.summary)}</p>
          <ul class="facts">${factRow(c)}</ul>
        </header>
        ${block("The challenge", `<p>${esc(c.challenge)}</p>`)}
        ${block("What I did", didList(c))}
        ${block("The results", resultsBlock(c))}
        ${block("What I learned", `<p>${t(c.learned)}</p>`)}
        ${note}
        ${caseNav(i)}
        <div class="cs-cta reveal"><h2>Open to remote content marketing roles.</h2><a class="btn btn--primary" href="${ROOT}index.html#contact">Get in touch ${icon.arrow}</a></div>
      </div>`;
  }

  /* ---------- Writing page ---------- */

  function writingRow(item) {
    return `
      <li class="wrow">
        <h3>${esc(item.title)}</h3>
        <span class="post__topic">${esc(item.topic)}</span>
        ${readAction(item)}
      </li>`;
  }

  function writingPage() {
    const W = S.writing;
    const groups = W.groups
      .map((g) => `<section class="wgroup reveal"><div class="wgroup__head"><h2>${esc(g.brand)}</h2><span>${esc(g.site)}</span></div><ul class="wlist" role="list">${g.items.map(writingRow).join("")}</ul></section>`)
      .join("");
    const tl = W.thoughtLeadership;
    const tlLinks = tl.links.length ? `<ul class="wlist" role="list">${tl.links.map((l) => writingRow(Object.assign({ topic: "Ghostwritten" }, l))).join("")}</ul>` : "";
    return `
      <div class="wrap">
        <header class="cs-hero" data-enter>
          ${label("", "Writing")}
          <h1>Published writing</h1>
          <p class="lead">${esc(W.pageIntro)}</p>
        </header>
        <div class="section">${groups}
          <section class="wgroup reveal"><div class="wgroup__head"><h2>E-books and long-form</h2></div><p>${t(W.ebooks)}</p></section>
          <section class="wgroup reveal"><div class="wgroup__head"><h2>Thought leadership</h2></div><p>${esc(tl.text)}</p>${tlLinks}</section>
        </div>
      </div>`;
  }

  Object.assign(window.UI, { caseStudy, writingPage });
})();
