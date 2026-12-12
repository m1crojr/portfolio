/* Home page sections, built from content.js in the kit's markup. Each function returns the inner HTML
   of one <section data-render="..."> in index.html. */
(function () {
  "use strict";

  const { S, esc, t, isSet, visible, caseUrl, extLink, glyph, arrow, resume } = window.UI;

  /* Real marks from Simple Icons (assets/icons); a tool without a mark shows its name alone. */
  const TOOL_ICONS = {
    "Google Search Console": "googlesearchconsole", "Google Analytics 4": "googleanalytics", Webflow: "webflow",
    Wix: "wix", HubSpot: "hubspot", Hootsuite: "hootsuite", "Meta Ads Manager": "meta", "Google Workspace": "google",
    n8n: "n8n", "Google Apps Script": "googleappsscript", Claude: "claude", "Claude Code": "claude"
  };

  const head = (id, title, line) =>
    `<div class="section-head"><h2 id="${id}">${esc(title)}</h2>${line ? `<p>${line}</p>` : ""}</div>`;

  /* ---------- Hero: three words (each slides right on hover as its line drawing comes in), the intro,
     one button, and the sketch portrait ---------- */
  function hero() {
    const h = S.hero;
    const p = S.person;
    const words = h.words
      .map((w) => `<span class="word">${glyph(w.icon, "word__ic")}<span class="word__t">${esc(w.text)}.</span></span>`)
      .join(" ");
    const portrait = isSet(p.sketch)
      ? `<img class="hero__sketch" src="${esc(p.sketch)}" alt="Sketch portrait of ${esc(p.name)}" width="800" height="1000" fetchpriority="high">`
      : `<span class="hero__ph">${t(p.sketchPlaceholder)}</span>`;
    return `<div class="wrap"><div class="hero-text grid hero__grid">
      <div class="hero__text span-6">
        <h1 id="hero-h" class="words">${words}</h1>
        <p class="hero__lead">${esc(h.intro)}</p>
        <div class="btn-row"><a class="btn btn--primary" href="#contact">${esc(h.primary)}${arrow}</a></div>
        <p class="hero__note t-small">${esc(h.note)}</p>
      </div>
      <div class="hero__media span-6 start-7">${portrait}</div>
    </div></div>`;
  }

  /* ---------- Selected work ---------- */
  const pct = (v, max) => `${Math.max(4, Math.round((v / max) * 100))}%`;

  function bars(cmp) {
    const max = Math.max(cmp.before.value, cmp.after.value);
    const row = (p, now) =>
      `<div class="viz__row${now ? " is-now" : ""}"><span class="viz__yr">${esc(p.year)}</span><span class="viz__track"><span class="viz__bar" style="--w:${pct(p.value, max)}"></span></span><span class="viz__val">${esc(p.text)}</span></div>`;
    return `<div class="viz__group"><p class="viz__label">${esc(cmp.label)}</p>${row(cmp.before, false)}${row(cmp.after, true)}</div>`;
  }

  const barsAlt = (cmp) => `${cmp.label}: ${cmp.before.text} in ${cmp.before.year}, ${cmp.after.text} in ${cmp.after.year}`;

  function shots(c) {
    return `<div class="viz viz--shots">${c.screenshots
      .map((s) => (s.src
        ? `<div class="shot"><img src="${esc(s.src)}" alt="${esc(s.alt)}" loading="lazy"></div>`
        : `<div class="shot shot--empty">${t(s.placeholder)}</div>`))
      .join("")}</div>`;
  }

  function visual(c, wide) {
    if (c.compare && c.compare.length) {
      const list = c.compare.slice(0, wide ? 2 : 1);
      return `<div class="viz" role="img" aria-label="${esc(list.map(barsAlt).join(". "))}">${list.map(bars).join("")}</div>`;
    }
    if (c.screenshots) return shots(c);
    const figs = c.stats.slice(1);
    return `<div class="viz viz--figs" role="img" aria-label="${esc(figs.map((s) => `${s.value} ${s.label}`).join(". "))}">${figs
      .map((s) => `<div class="viz__fig"><span class="viz__num">${esc(s.value)}</span><span class="viz__cap">${esc(s.label)}</span></div>`)
      .join("")}</div>`;
  }

  function caseCard(c, span, wide) {
    const lead = c.stats.length
      ? `<p class="case__num"><span class="t-stat">${esc(c.stats[0].value)}</span><span class="case__cap">${esc(c.stats[0].label)}</span></p>`
      : `<p class="case__num"><span class="case__cap">${esc(c.headline)}</span></p>`;
    return `<a class="card card--open case span-${span}" href="${caseUrl(c)}">
      <h3>${esc(c.title)}</h3>
      ${lead}
      <p>${esc(c.card)}</p>
      <span class="link">Read the case study</span>
      <div class="panel">${visual(c, wide)}</div>
    </a>`;
  }

  /* the two lead case studies, then the other three in a section of their own */
  function work() {
    return `<div class="wrap">
      ${head("work-h", S.work.title, esc(S.work.intro))}
      <div class="grid fill">${S.caseStudies.slice(0, 2).map((c) => caseCard(c, 6, true)).join("")}</div>
    </div>`;
  }

  function moreWork() {
    return `<div class="wrap">
      ${head("more-work-h", S.work.moreTitle)}
      <div class="grid fill">${S.caseStudies.slice(2).map((c) => caseCard(c, 4, false)).join("")}</div>
    </div>`;
  }

  /* ---------- What I do, and the tools ---------- */
  /* a tool with no mark shows its own first letter on an ink tile, never a drawn logo */
  function tool(name) {
    const f = TOOL_ICONS[name];
    const mark = f
      ? `<img class="tool__ic" src="assets/icons/${f}.svg" alt="" width="32" height="32" loading="lazy">`
      : `<span class="tool__ic tool__ic--text" aria-hidden="true">${esc(name[0])}</span>`;
    return `<li class="wall__tool">${mark}<span>${esc(name)}</span></li>`;
  }

  function services() {
    const sv = S.services;
    const cards = sv.blocks
      .map((b) => `<article class="card span-4 service">${glyph(b.icon, "service__ic")}<h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></article>`)
      .join("");
    return `<div class="wrap">
      ${head("services-h", sv.title, esc(sv.skills.join(" · ")))}
      <div class="grid services">${cards}</div>
    </div>`;
  }

  function tools() {
    const tg = S.tools.groups;
    const groups = tg
      .map((g) => `<div class="wall__group"><p class="wall__name">${esc(g.name)}</p><ul class="wall__list">${g.items.map(tool).join("")}</ul></div>`)
      .join("");
    const alt = tg.map((g) => `${g.name}: ${g.items.join(", ")}`).join(". ");
    return `<div class="wrap">
      <div class="section-head section-head--split">
        <h2 id="tools-h">${esc(S.tools.title)}</h2>
        <a class="link" href="#work">See the case studies</a>
      </div>
      <div class="wall" role="img" aria-label="${esc(alt)}">${groups}</div>
    </div>`;
  }

  /* ---------- Experience: one short strip; the full detail is in the resume ---------- */
  function experienceStrip() {
    const rows = S.experience.strip
      .map((r) => `<li class="xp__row"><p class="xp__years t-label">${esc(r.years)}</p><div><h3>${esc(r.role)}</h3><p class="xp__co">${esc(r.company)}</p><p class="xp__line">${t(r.line)}</p></div></li>`)
      .join("");
    return `<div class="xp">
      <p id="experience" class="xp__title t-label">${esc(S.experience.title)}</p>
      <ul class="xp__list">${rows}</ul>
      <a class="link" href="${resume}" target="_blank" rel="noopener">Full detail in my resume</a>
    </div>`;
  }

  /* ---------- Writing samples ---------- */
  function writingItem(it, g) {
    const meta = `<span class="wrow__meta t-label">${esc(g.brand)} · ${esc(it.topic)}</span>`;
    if (!it.url) return `<li class="wrow">${meta}<span class="wrow__title">${esc(it.title)}</span>${t(it.placeholder || "[ADD LINK]")}</li>`;
    return `<li class="wrow"><a href="${esc(it.url)}" target="_blank" rel="noopener">${meta}<span class="wrow__title">${esc(it.title)}</span></a></li>`;
  }

  function writing() {
    const w = S.writing;
    const items = w.groups.flatMap((g) => g.items.filter((i) => i.featured).map((i) => writingItem(i, g))).slice(0, 8);
    return `<div class="wrap">
      <div class="section-head section-head--split">
        <div><h2 id="writing-h">${esc(w.title)}</h2><p>${esc(w.intro)}</p></div>
        <a class="link" href="writing.html">See all writing</a>
      </div>
      <ul class="wlist">${items.join("")}</ul>
    </div>`;
  }

  /* ---------- Things I've built ---------- */
  /* the workflow as four still steps: real marks for the products, line glyphs for the two stages */
  const FLOW_ICONS = {
    "Google Drive": { src: "googledrive.svg", brand: true },
    n8n: { src: "n8n.svg", brand: true },
    "AI draft": { src: "ui-sparkles-white.svg" },
    "Editor review": { src: "ui-user-check-white.svg" }
  };

  function flowStep(label) {
    const ic = FLOW_ICONS[label];
    const mark = !ic
      ? `<span class="flow__ic flow__ic--text">${esc(label[0])}</span>`
      : ic.brand
        ? `<span class="flow__ic"><img src="assets/icons/${ic.src}" alt="" width="32" height="32" loading="lazy"></span>`
        : `<span class="flow__ic flow__ic--glyph"><img src="assets/icons/${ic.src}" alt="" width="28" height="28" loading="lazy"></span>`;
    return `<div class="flow__step">${mark}<span class="flow__label">${esc(label)}</span></div>`;
  }

  function flowChart(item) {
    return `<div class="flow" role="img" aria-label="${esc(`Workflow: ${item.flow.join(", then ")}`)}">${item.flow.map(flowStep).join("")}</div>`;
  }

  function thumb(i) {
    if (isSet(i.image)) return `<div class="thumb"><img src="${esc(i.image)}" alt="${esc(i.title)}" loading="lazy"></div>`;
    if (i.flow) return `<div class="thumb thumb--flow">${flowChart(i)}</div>`;
    return `<div class="thumb thumb--empty">${t("[ADD SCREENSHOT]")}</div>`;
  }

  function projectLinks(i) {
    const links = [];
    if (isSet(i.url)) links.push(extLink(i.url, "Live site"));
    if (isSet(i.caseUrl)) links.push(extLink(i.caseUrl, "Case study"));
    if (!links.length && i.placeholder) links.push(t(i.placeholder));
    return links.length ? `<p class="project__links">${links.join("")}</p>` : "";
  }

  function project(i) {
    return `<article class="card card--open span-3 project">
      ${thumb(i)}
      <h3>${esc(i.title)}</h3>
      <p class="project__pr">${esc(i.problem)} → ${esc(i.result)}.</p>
      <ul class="tags">${i.tags.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      ${projectLinks(i)}
    </article>`;
  }

  function built() {
    const b = S.built;
    return `<div class="wrap">
      ${head("built-h", b.title, esc(b.intro))}
      <a class="freelance" href="#contact"><span class="freelance__dot" aria-hidden="true"></span><span>${esc(b.freelance)}</span>${arrow}</a>
      <div class="grid projects">${b.items.filter(visible).map(project).join("")}</div>
    </div>`;
  }

  /* ---------- The statement (word-highlight) and About ---------- */
  const STRONG = "the same week";
  function splitAbout() {
    const p = S.about.paragraphs[1];
    const cut = p.indexOf(". ") + 1;
    return { statement: p.slice(0, cut), rest: p.slice(cut).trim() };
  }

  function statement() {
    const s = esc(splitAbout().statement).replace(STRONG, `<strong>${STRONG}</strong>`);
    return `<div class="wrap"><p class="mo-wh__text">${s}</p></div>`;
  }

  function about() {
    const a = S.about;
    const paras = [a.paragraphs[0], splitAbout().rest, ...a.paragraphs.slice(2)];
    if (a.personal.show) paras.push(a.personal.text);
    return `<div class="wrap">
      ${head("about-h", a.title)}
      <div class="grid grid--top fill">
        <div class="span-6 about__text">${paras.map((x) => `<p>${t(x)}</p>`).join("")}</div>
        <div class="span-5 start-8">${experienceStrip()}</div>
      </div>
    </div>`;
  }

  /* ---------- Testimonials (hidden until SHOW_TESTIMONIALS is true) ---------- */
  function testimonials() {
    const items = S.testimonials.items
      .map((q) => `<figure class="quote span-4"><blockquote>${t(q.quote)}</blockquote><figcaption>${t(q.name)}, ${t(q.title)}, ${t(q.company)}</figcaption></figure>`)
      .join("");
    return `<div class="wrap">${head("testimonials-h", S.testimonials.title)}<div class="grid">${items}</div></div>`;
  }

  Object.assign(window.UI, {
    home: { hero, work, moreWork, services, tools, writing, built, statement, about },
    testimonials,
    writingItem,
    bars
  });
})();
