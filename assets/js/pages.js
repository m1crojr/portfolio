/* Case study pages and the full writing list. */
(function () {
  "use strict";

  const { S, ROOT, PH, esc, t, visible, caseUrl, icon, readAction } = window.UI;

  /* ---------- Case study page ---------- */

  function factRow(c) {
    return c.facts
      .map((f) => {
        const value = f.confirmed === false ? t(f.placeholder) : esc(f.value);
        return `<li><span class="mono">${esc(f.label)}</span>${value}</li>`;
      })
      .join("");
  }

  function channelTags(c) {
    const ch = c.facts.find((f) => f.label === "Channels");
    if (!ch) return "";
    return `<ul class="cs-tags" role="list">${ch.value.split(/,\s*/).map((x) => `<li class="tag">${esc(x)}</li>`).join("")}</ul>`;
  }

  function kpis(c) {
    if (!c.stats.length) {
      return `<div class="cs-kpis cs-kpis--empty"><span class="mono">Scope</span><span class="stat__num">${esc(c.headline)}</span></div>`;
    }
    const items = c.stats.map((s) => `<li><span class="stat__num">${esc(s.value)}</span><span class="stat__label">${esc(s.label)}</span></li>`).join("");
    return `<ul class="cs-kpis" role="list">${items}</ul>`;
  }

  function didList(c) {
    const items = c.did.filter(visible);
    const confirmed = items.filter((d) => !PH.test(d.text));
    if (!confirmed.length && c.didPlaceholder) {
      return `<p>${t(c.didPlaceholder)}</p>${items.map((d) => `<p>${t(d.text)}</p>`).join("")}`;
    }
    return `<ul class="bullets">${items.map((d) => `<li>${t(d.text)}</li>`).join("")}</ul>`;
  }

  function bar(m, side, cls) {
    const max = Math.max(m.before.value, m.after.value);
    const w = Math.max((m[side].value / max) * 100, 1.5).toFixed(1);
    return `<div class="bar ${cls}"><span>${esc(m[side].year)}</span><div class="bar__track"><div class="bar__fill${w < 22 ? " is-tight" : ""}" style="--w:${w}%"><span>${esc(m[side].text)}</span></div></div></div>`;
  }

  function compareBars(c) {
    if (!c.compare || !c.compare.length) return "";
    const items = c.compare
      .map((m) => `<div class="compare__item"><p class="compare__label">${esc(m.label)}</p>${bar(m, "before", "bar--before")}${bar(m, "after", "bar--after")}</div>`)
      .join("");
    return `<div class="compare" data-compare>${items}</div>`;
  }

  function resultsBlock(c) {
    const shots = c.screenshots
      ? `<div class="shots">${c.screenshots.map((s) => (s.src ? `<img src="${ROOT}${esc(s.src)}" alt="${esc(s.alt)}" loading="lazy">` : `<div class="ph-box">${esc(s.placeholder)}</div>`)).join("")}</div>`
      : "";
    const list = c.results.every((r) => PH.test(r))
      ? c.results.map((r) => `<p>${t(r)}</p>`).join("")
      : `<ul class="bullets">${c.results.map((r) => `<li>${t(r)}</li>`).join("")}</ul>`;
    return `${compareBars(c)}${list}${shots}`;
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
        <a href="${caseUrl(prev)}"><span class="mono">Previous case study</span><strong>${esc(prev.title)}</strong></a>
        <a href="${caseUrl(next)}"><span class="mono">Next case study</span><strong>${esc(next.title)}</strong></a>
      </nav>`;
  }

  function closing() {
    return `
      <section class="closing" aria-label="Contact">
        <div class="wrap">
          <div class="contact">
            <h2>Let's<br><span class="accent">talk.</span></h2>
            <div class="contact__body">
              <p>${esc(S.contact.line)}</p>
              <div class="btn-row"><a class="btn btn--primary" href="${ROOT}index.html#contact">Get in touch ${icon.arrow}</a></div>
            </div>
          </div>
        </div>
      </section>`;
  }

  function caseStudy(slug) {
    const i = S.caseStudies.findIndex((c) => c.slug === slug);
    const c = S.caseStudies[i];
    const note = c.dataNote ? `<p class="data-note">Data note: ${esc(c.dataNote)}</p>` : "";
    return `
      <div class="cs-band">
        <div class="wrap">
          <header class="cs-hero">
            <div data-enter>
              <ol class="crumb mono"><li><a href="${ROOT}index.html#work">Work</a></li><li aria-current="page">${esc(c.title)}</li></ol>
              <h1>${esc(c.title)}</h1>
              <p class="lead">${esc(c.summary)}</p>
              ${channelTags(c)}
            </div>
            ${kpis(c)}
          </header>
          <ul class="facts" role="list">${factRow(c)}</ul>
        </div>
      </div>
      <div class="wrap">
        <div class="cs-body">
          ${block("The challenge", `<p>${esc(c.challenge)}</p>`)}
          ${block("What I did", didList(c))}
          ${block("The results", resultsBlock(c))}
          ${block("What I learned", `<p>${t(c.learned)}</p>`)}
          ${note}
        </div>
        ${caseNav(i)}
      </div>
      ${closing()}`;
  }

  /* ---------- Writing page ---------- */

  function writingRow(item) {
    return `
      <li class="wrow">
        <h3>${esc(item.title)}</h3>
        <span class="mono">${esc(item.topic)}</span>
        ${readAction(item)}
      </li>`;
  }

  function writingGroup(title, meta, inner) {
    return `<section class="wgroup reveal"><div class="wgroup__head"><h2>${esc(title)}</h2>${meta ? `<span class="mono">${esc(meta)}</span>` : ""}</div>${inner}</section>`;
  }

  function writingPage() {
    const W = S.writing;
    const groups = W.groups
      .map((g) => writingGroup(g.brand, g.site, `<ul class="wlist" role="list">${g.items.map(writingRow).join("")}</ul>`))
      .join("");
    const tl = W.thoughtLeadership;
    const tlLinks = tl.links.length ? `<ul class="wlist" role="list">${tl.links.map((l) => writingRow(Object.assign({ topic: "Ghostwritten" }, l))).join("")}</ul>` : "";
    return `
      <div class="wrap">
        <header class="page-head" data-enter>
          <p class="mono">Writing</p>
          <h1>Published <span class="accent">writing.</span></h1>
          <p class="lead">${esc(W.pageIntro)}</p>
        </header>
        <div class="section">
          ${groups}
          ${writingGroup("E-books and long-form", "", `<p>${t(W.ebooks)}</p>`)}
          ${writingGroup("Thought leadership", "", `<p>${esc(tl.text)}</p>${tlLinks}`)}
        </div>
      </div>
      ${closing()}`;
  }

  Object.assign(window.UI, { caseStudy, writingPage });
})();
