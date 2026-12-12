/* Home page sections, built from content.js in the kit's markup. Each function returns the inner HTML
   of one <section data-render="..."> in index.html. */
(function () {
  "use strict";

  const { S, esc, t, isSet, visible, caseUrl, extLink, arrow, resume } = window.UI;

  /* Real marks from Simple Icons (assets/icons); a tool without a mark shows its name alone. */
  const TOOL_ICONS = {
    "Google Search Console": "googlesearchconsole", "Google Analytics 4": "googleanalytics", Webflow: "webflow",
    Wix: "wix", HubSpot: "hubspot", Hootsuite: "hootsuite", "Meta Ads Manager": "meta", "Google Workspace": "google",
    n8n: "n8n", "Google Apps Script": "googleappsscript", Claude: "claude", "Claude Code": "claude"
  };

  const head = (id, title, line) =>
    `<div class="section-head"><h2 id="${id}">${esc(title)}</h2>${line ? `<p>${line}</p>` : ""}</div>`;

  /* ---------- Hero ---------- */
  function hero() {
    const h = S.hero;
    const facts = S.proof.stats
      .map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`)
      .join("");
    return `<div class="wrap"><div class="hero-text hero__in">
      <div>
        <p class="hero__eyebrow t-label">${esc(h.eyebrow)}</p>
        <h1 id="hero-h">${esc(h.headline)}</h1>
        <p class="hero__lead">${esc(h.subline)}</p>
        <div class="btn-row">
          <a class="btn btn--primary" href="${resume}">${esc(h.secondary)}${arrow}</a>
          <a class="btn btn--secondary" href="#work">${esc(h.primary)}</a>
        </div>
        <p class="hero__note t-small"><span class="dot" aria-hidden="true"></span>${esc(h.note)}</p>
      </div>
      <div class="hero__proof">
        <dl class="hero__facts proof">${facts}</dl>
        <p class="proof__note t-small muted">${esc(S.proof.footnote)}</p>
      </div>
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
    const blocks = sv.blocks
      .map((b) => `<div class="span-6 service"><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></div>`)
      .join("");
    return `<div class="wrap">
      ${head("services-h", sv.title, esc(sv.skills.join(" · ")))}
      <div class="grid services">${blocks}</div>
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

  /* ---------- Experience ---------- */
  const figPanel = (figs) =>
    `<div class="panel role__panel"><div class="viz viz--figs viz--grid" role="img" aria-label="${esc(figs.map((f) => `${f.value} ${f.label}`).join(". "))}">${figs
      .map((f) => `<div class="viz__fig"><span class="viz__num">${esc(f.value)}</span><span class="viz__cap">${esc(f.label)}</span></div>`)
      .join("")}</div></div>`;

  function role(r) {
    return `<article class="role grid">
      <div class="span-6 role__meta">
        <h3>${esc(r.title)}</h3>
        <p>${esc(r.company)}</p>
        <p class="t-small muted">${esc(r.dates)} · ${esc(r.place)}</p>
        ${r.brands ? `<p class="role__brands">${esc(r.brands)}</p>` : ""}
        ${r.figures ? figPanel(r.figures) : ""}
      </div>
      <ul class="span-6 start-7 bullets">${r.points.map((p) => `<li>${t(p)}</li>`).join("")}</ul>
    </article>`;
  }

  function experience() {
    const ex = S.experience;
    const [lead, promo, writer] = ex.roles;
    return `<div class="wrap">
      <div class="group">
        ${head("experience-h", ex.title)}
        ${role(lead)}
      </div>
      <div class="group">
        <p class="promoted t-label">${esc(promo.promoted)}</p>
        ${role(writer)}
        <div class="role grid role--edu">
          <div class="span-6 role__meta"><h3>Education</h3></div>
          <ul class="span-6 start-7 bullets">${ex.education.map((e) => `<li>${t(e)}</li>`).join("")}</ul>
        </div>
        <a class="link role__more" href="${resume}">Download the full resume</a>
      </div>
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
    return `<li class="flow__step">${mark}<span class="flow__label">${esc(label)}</span></li>`;
  }

  function flowChart(item) {
    return `<ol class="flow" role="img" aria-label="${esc(item.text)}">${item.flow.map(flowStep).join("")}</ol>`;
  }

  function built() {
    const b = S.built;
    const items = b.items.filter(visible);
    const flow = items.find((i) => i.flow);
    const rows = items
      .filter((i) => !i.flow)
      .map((i) => {
        const link = i.url ? extLink(i.url, "Open it") : t(i.placeholder || "");
        return `<li><span class="rows__name">${esc(i.title)}</span><p>${esc(i.text)}</p><span class="rows__more">${link}</span></li>`;
      })
      .join("");
    return `<div class="wrap">
      ${head("built-h", b.title, esc(b.intro))}
      <div class="grid grid--top fill">
        <ul class="rows built__rows span-6">${rows}</ul>
        <div class="span-6 start-7 built__flow">
          <h3>${esc(flow.title)}</h3>
          <p>${esc(flow.text)}</p>
          <div class="panel">${flowChart(flow)}</div>
        </div>
      </div>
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
    const p = S.person;
    const photo = isSet(p.headshot)
      ? `<img class="frame__img" src="${esc(p.headshot)}" alt="${esc(p.name)}" loading="lazy" data-source="client" data-subject="portrait">`
      : `<span class="frame__ph">${t(p.headshotPlaceholder)}</span>`;
    return `<div class="wrap">
      ${head("about-h", a.title)}
      <div class="grid grid--top fill">
        <div class="span-6 about__text">${paras.map((x) => `<p>${t(x)}</p>`).join("")}</div>
        <div class="frame frame--photo frame--fill span-6 start-7 about__photo">${photo}</div>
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
    home: { hero, work, moreWork, services, tools, experience, writing, built, statement, about },
    testimonials,
    writingItem,
    bars
  });
})();
