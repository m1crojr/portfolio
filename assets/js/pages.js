/* Case study pages and the full writing list, in the kit's markup. Their sections are long reads, so
   they take their content's height (main.page in site.css) rather than one screen each. */
(function () {
  "use strict";

  const { S, ROOT, PH, esc, t, visible, caseUrl, writingItem, bars } = window.UI;

  /* ---------- Case study page ---------- */
  function facts(c) {
    return c.facts
      .map((f) => `<div><dt>${esc(f.label)}</dt><dd>${f.confirmed === false ? t(f.placeholder) : esc(f.value)}</dd></div>`)
      .join("");
  }

  function kpis(c) {
    if (!c.stats.length) return "";
    return `<ul class="kpis">${c.stats
      .map((s) => `<li><span class="kpis__num">${esc(s.value)}</span><span class="kpis__cap">${esc(s.label)}</span></li>`)
      .join("")}</ul>`;
  }

  const list = (items) => `<ul class="bullets">${items.map((x) => `<li>${t(x)}</li>`).join("")}</ul>`;

  function didList(c) {
    const items = c.did.filter(visible).map((d) => d.text);
    const confirmed = items.filter((x) => !PH.test(x));
    if (!confirmed.length && c.didPlaceholder) return `<p>${t(c.didPlaceholder)}</p>${items.map((x) => `<p>${t(x)}</p>`).join("")}`;
    return list(items);
  }

  function resultsVisual(c) {
    if (c.compare && c.compare.length) return `<div class="panel cs-viz"><div class="viz" role="img" aria-label="${esc(c.compare.map((m) => `${m.label}: ${m.before.text} in ${m.before.year}, ${m.after.text} in ${m.after.year}`).join(". "))}">${c.compare.map(bars).join("")}</div></div>`;
    if (c.screenshots) {
      return `<div class="cs-shots">${c.screenshots
        .map((s) => (s.src ? `<img src="${ROOT}${esc(s.src)}" alt="${esc(s.alt)}" loading="lazy">` : `<div class="shot shot--empty">${t(s.placeholder)}</div>`))
        .join("")}</div>`;
    }
    return "";
  }

  function results(c) {
    const text = c.results.every((r) => PH.test(r)) ? c.results.map((r) => `<p>${t(r)}</p>`).join("") : list(c.results);
    const note = c.dataNote ? `<p class="t-small muted cs-note">Data: ${esc(c.dataNote)}</p>` : "";
    return `<div class="grid grid--top">
      <div class="span-6 cs-text">${text}${note}</div>
      <div class="span-6 start-7">${resultsVisual(c)}</div>
    </div>`;
  }

  function caseNav(i) {
    const all = S.caseStudies;
    const prev = all[(i - 1 + all.length) % all.length];
    const next = all[(i + 1) % all.length];
    const card = (c, label) => `<a class="card cs-next span-6" href="${caseUrl(c)}"><span class="t-label muted">${label}</span><span class="t-card">${esc(c.title)}</span><span class="muted t-small">${esc(c.headline)}</span></a>`;
    return `<nav class="grid" aria-label="More case studies">${card(prev, "Previous case study")}${card(next, "Next case study")}</nav>`;
  }

  function caseStudy(slug) {
    const i = S.caseStudies.findIndex((c) => c.slug === slug);
    const c = S.caseStudies[i];
    return `
      <section class="section cs-head" data-enter aria-labelledby="cs-h">
        <div class="wrap">
          <p class="t-label crumb"><a href="${ROOT}index.html#work">Work</a> / ${esc(c.title)}</p>
          <h1 id="cs-h">${esc(c.title)}</h1>
          <p class="t-lead cs-lead">${esc(c.summary)}</p>
          ${kpis(c)}
          <dl class="hero__facts cs-facts">${facts(c)}</dl>
        </div>
      </section>
      <section class="section" aria-labelledby="cs-ch">
        <div class="wrap grid grid--top">
          <div class="span-6 cs-text"><h2 id="cs-ch">The challenge</h2><p>${esc(c.challenge)}</p></div>
          <div class="span-6 start-7 cs-text"><h2>What I did</h2>${didList(c)}</div>
        </div>
      </section>
      <section class="section ground-surface" aria-labelledby="cs-res">
        <div class="wrap"><div class="section-head"><h2 id="cs-res">The results</h2></div>${results(c)}</div>
      </section>
      <section class="section" aria-labelledby="cs-learn">
        <div class="wrap">
          <div class="section-head"><h2 id="cs-learn">What I learned</h2></div>
          <p class="cs-learned">${t(c.learned)}</p>
          ${caseNav(i)}
        </div>
      </section>`;
  }

  /* ---------- Writing page ---------- */
  function writingPage() {
    const W = S.writing;
    const groups = W.groups
      .map((g) => `<section class="section wgroup" id="${g.site.replace(/\W+/g, "-")}" aria-labelledby="w-${g.site.replace(/\W+/g, "-")}">
        <div class="wrap">
          <div class="section-head section-head--split"><div><h2 id="w-${g.site.replace(/\W+/g, "-")}">${esc(g.brand)}</h2></div><span class="muted">${esc(g.site)}</span></div>
          <ul class="wlist">${g.items.map((it) => writingItem(it, g)).join("")}</ul>
        </div></section>`)
      .join("");
    const tl = W.thoughtLeadership;
    const tlLinks = tl.links.map((l) => writingItem(Object.assign({ topic: "Ghostwritten" }, l), { brand: "Thought leadership" })).join("");
    return `
      <section class="section cs-head" data-enter aria-labelledby="w-h">
        <div class="wrap">
          <p class="t-label crumb"><a href="${ROOT}index.html#writing">Home</a> / Writing</p>
          <h1 id="w-h">Published writing</h1>
          <p class="t-lead cs-lead">${esc(W.pageIntro)}</p>
        </div>
      </section>
      ${groups}
      <section class="section wgroup" aria-labelledby="w-more">
        <div class="wrap grid grid--top">
          <div class="span-6 cs-text"><h2 id="w-more">E-books and long-form</h2><p>${t(W.ebooks)}</p></div>
          <div class="span-6 start-7 cs-text"><h2>Thought leadership</h2><p>${esc(tl.text)}</p>${tlLinks ? `<ul class="wlist">${tlLinks}</ul>` : ""}</div>
        </div>
      </section>`;
  }

  Object.assign(window.UI, { caseStudy, writingPage });
})();
