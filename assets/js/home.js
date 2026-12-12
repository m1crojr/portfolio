/* Home page sections. */
(function () {
  "use strict";

  const { S, ROOT, esc, t, isSet, visible, caseUrl, icon, heading, extLink, intLink, mailto } = window.UI;

  function secHead(title, meta, id) {
    return `
      <div class="sec-head reveal">
        <h2${id ? ` id="${id}"` : ""}>${heading(title)}</h2>
        ${meta ? `<p class="sec-head__meta">${meta}</p>` : ""}
      </div>`;
  }

  function hero() {
    const h = S.hero;
    const p = S.person;
    const words = esc(h.headline).replace(/trusted\.$/, '<span class="accent">trusted.</span>');
    const photo = p.headshot
      ? `<div class="portrait__frame"><img src="${ROOT}${esc(p.headshot)}" alt="Portrait of ${esc(p.name)}" width="800" height="800" fetchpriority="high"></div>`
      : `<div class="portrait__frame ph-box">${esc(p.headshotPlaceholder)}</div>`;
    return `
      <div class="wrap">
        <div data-enter>
          <p class="hero__eyebrow mono">${esc(h.eyebrow)}</p>
          <h1>${words}</h1>
          <p class="hero__sub">${esc(h.subline)}</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="#work">${esc(h.primary)} ${icon.arrow}</a>
            <a class="link" href="${ROOT}${S.settings.resume}">${esc(h.secondary)} ${icon.out}</a>
          </div>
          <p class="hero__note"><span class="dot" aria-hidden="true"></span>${esc(h.note)}</p>
        </div>
        <div class="portrait" data-enter>${photo}</div>
      </div>`;
  }

  function proof() {
    const tiles = S.proof.stats
      .map((s) => `<li class="stat"><span class="stat__num">${esc(s.value)}</span><span class="stat__label">${esc(s.label)}</span></li>`)
      .join("");
    return `
      <div class="wrap reveal">
        <h2 class="visually-hidden" id="proof-title">Results in numbers</h2>
        <ul class="stats" role="list">${tiles}</ul>
        <p class="footnote">${esc(S.proof.footnote)}</p>
      </div>`;
  }

  /* "5.8M impressions in 2026" -> big "5.8M", small "impressions in 2026" */
  function headlineParts(text) {
    const m = text.match(/^([+]?[\d.,]+[A-Za-z%+]*)\s+(.*)$/);
    return m ? { big: m[1], small: m[2] } : { big: "", small: text };
  }

  function featureCard(c) {
    const h = headlineParts(c.headline);
    return `
      <article class="fcard reveal">
        <div class="fcard__top"><h3>${esc(c.title)}</h3><span class="mono">${esc(c.facts[2].value)}</span></div>
        <div class="fcard__stat"><span class="fcard__num">${esc(h.big)}</span><span class="fcard__what">${t(h.small)}</span></div>
        <p class="fcard__text">${esc(c.card)}</p>
        <a class="link" href="${caseUrl(c)}">Read the case study ${icon.out}</a>
      </article>`;
  }

  function caseRow(c) {
    const h = headlineParts(c.headline);
    const num = h.big
      ? `<span class="row__num">${esc(h.big)}</span><span class="row__what">${t(h.small)}</span>`
      : `<span class="row__num row__num--text">${t(h.small)}</span><span class="row__what">${esc(c.card)}</span>`;
    return `
      <li class="row">
        <h3><a href="${caseUrl(c)}">${esc(c.title)}</a></h3>
        ${num}
        <svg class="row__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12L12 4M5 4h7v7" stroke="currentColor" stroke-width="1.4"/></svg>
      </li>`;
  }

  function work() {
    const [a, b, ...rest] = S.caseStudies;
    return `
      <div class="wrap">
        ${secHead(S.work.title, esc(S.work.intro), "work-title")}
        <div class="feature-cards">${featureCard(a)}${featureCard(b)}</div>
        <ul class="rows reveal" role="list">${rest.map(caseRow).join("")}</ul>
      </div>`;
  }

  function services() {
    const blocks = S.services.blocks
      .map((b) => `<li class="service"><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></li>`)
      .join("");
    const tags = S.services.skills.map((s) => `<li class="tag">${esc(s)}</li>`).join("");
    return `
      <div class="wrap">
        ${secHead(S.services.title, "")}
        <ul class="services reveal" role="list">${blocks}</ul>
        <h3 class="visually-hidden">Skills</h3>
        <ul class="tags reveal" role="list">${tags}</ul>
      </div>`;
  }

  function role(r) {
    if (r.promoted) {
      return `<li class="promoted"><span class="promoted__pill">${icon.rise}${esc(r.promoted)}</span></li>`;
    }
    const brands = r.brands ? `<p class="role__brands">${esc(r.brands)}</p>` : "";
    return `
      <li class="role reveal">
        <div class="role__meta"><span class="role__dates">${esc(r.dates)}</span><span class="mono">${esc(r.place)}</span></div>
        <div>
          <h3>${esc(r.title)}</h3>
          <p class="role__company">${esc(r.company)}</p>
          ${brands}
          <ul class="bullets">${r.points.map((p) => `<li>${t(p)}</li>`).join("")}</ul>
        </div>
      </li>`;
  }

  function experience() {
    const E = S.experience;
    return `
      <div class="wrap">
        ${secHead(E.title, "<strong>Promoted in two years</strong> from Content Writer to Content Lead")}
        <ol class="timeline" role="list">${E.roles.map(role).join("")}</ol>
        <div class="edu reveal"><h3>Education</h3><ul>${E.education.map((e) => `<li>${t(e)}</li>`).join("")}</ul></div>
      </div>`;
  }

  function readAction(item) {
    return item.url ? extLink(item.url, "Read the piece", "link post__link") : t(item.placeholder || "[ADD LINK]");
  }

  function postCard(item) {
    return `
      <li class="post reveal">
        <p class="post__meta"><span class="mono">${esc(item.brand)}</span><span class="mono">${esc(item.topic)}</span></p>
        <h3>${esc(item.title)}</h3>
        <p class="post__foot">${readAction(item)}</p>
      </li>`;
  }

  function featuredPosts() {
    return S.writing.groups
      .flatMap((g) => g.items.map((it) => Object.assign({ brand: g.brand }, it)))
      .filter((it) => it.featured)
      .slice(0, 8);
  }

  function writing() {
    return `
      <div class="wrap">
        <div class="sec-head reveal">
          <div><h2>${heading(S.writing.title)}</h2><p class="sec-head__meta">${esc(S.writing.intro)}</p></div>
          ${intLink(`${ROOT}writing.html`, "See all writing")}
        </div>
        <ul class="writing-grid" role="list">${featuredPosts().map(postCard).join("")}</ul>
      </div>`;
  }

  function flowDiagram(steps) {
    const nodes = steps.map((x, i) => `<li class="flow__node${i === 1 ? " flow__node--hub" : ""}">${esc(x)}</li>`).join("");
    return `<ol class="flow" role="list" aria-label="Workflow: ${esc(steps.join(", then "))}">${nodes}</ol>`;
  }

  function labFeature(b) {
    return `
      <article class="lab__feature reveal">
        <div class="lab__visual">${flowDiagram(b.flow)}</div>
        <h3>${esc(b.title)}</h3>
        <p>${esc(b.text)}</p>
      </article>`;
  }

  function labItem(b) {
    const shot = b.image ? `<div class="lab__shot"><img src="${ROOT}${esc(b.image)}" alt="${esc(b.title)}" width="1280" height="720" loading="lazy"></div>` : "";
    const action = b.url ? extLink(b.url, "Open the project") : b.placeholder ? t(b.placeholder) : "";
    return `<li class="lab__item">${shot}<h3>${esc(b.title)}</h3><p>${esc(b.text)}</p>${action}</li>`;
  }

  function built() {
    const B = S.built;
    const items = B.items.filter(visible);
    const feature = items.find((b) => b.flow);
    const others = items.filter((b) => b !== feature);
    return `
      <div class="wrap">
        ${secHead(B.title, esc(B.intro))}
        <div class="lab">
          ${feature ? labFeature(feature) : ""}
          <ul class="lab__list reveal" role="list">${others.map(labItem).join("")}</ul>
        </div>
      </div>`;
  }

  function tools() {
    const groups = S.tools.groups
      .map((g) => `<li class="tools__group"><h3 class="mono">${esc(g.name)}</h3><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></li>`)
      .join("");
    return `
      <div class="wrap">
        ${secHead(S.tools.title, "")}
        <ul class="tools reveal" role="list">${groups}</ul>
      </div>`;
  }

  function about() {
    const A = S.about;
    const p = S.person;
    const photo = p.headshot
      ? `<div class="about__photo"><img src="${ROOT}${esc(p.headshot)}" alt="${esc(p.name)}" width="800" height="1000" loading="lazy"></div>`
      : `<div class="about__photo ph-box">${esc(p.headshotPlaceholder)}</div>`;
    const [first, ...rest] = A.paragraphs;
    const personal = visible(A.personal) ? `<p>${t(A.personal.text)}</p>` : "";
    return `
      <div class="wrap">
        ${secHead(A.title, "")}
        <div class="about reveal">${photo}
          <div class="about__text"><p class="about__lead">${esc(first)}</p>${rest.map((x) => `<p>${esc(x)}</p>`).join("")}${personal}</div>
        </div>
      </div>`;
  }

  function testimonials() {
    const T = S.testimonials;
    const quotes = T.items
      .map((q) => `<figure class="quote"><blockquote>${t(q.quote)}</blockquote><figcaption>${t(q.name)}, ${t(q.title)}, ${t(q.company)}</figcaption></figure>`)
      .join("");
    return `<div class="wrap">${secHead(T.title, "")}<div class="quotes reveal">${quotes}</div></div>`;
  }

  function contactForm(endpoint) {
    return `
      <form class="form" action="${esc(endpoint)}" method="POST" novalidate data-form>
        <div><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required></div>
        <div><label for="f-email">Your email</label><input id="f-email" name="email" type="email" autocomplete="email" required aria-describedby="f-email-err"><p class="form__error" id="f-email-err" hidden>Write an email address with an @.</p></div>
        <div><label for="f-msg">Message</label><textarea id="f-msg" name="message" required></textarea></div>
        <div><button class="btn btn--primary" type="submit">Send message</button></div>
        <p class="form__status" role="status" data-form-status></p>
      </form>`;
  }

  function contactLinks() {
    const p = S.person;
    const li = isSet(p.linkedin) ? extLink(p.linkedin, "LinkedIn") : t(p.linkedin);
    const phone = visible(p.phone) ? t(p.phone.value) : "";
    return `<div class="contact__links">${li}${intLink(`${ROOT}${S.settings.resume}`, "Resume")}${phone}</div>`;
  }

  function contact() {
    const C = S.contact;
    const email = mailto();
    const emailBtn = email
      ? `<a class="btn btn--primary" href="${esc(email)}">Email me ${icon.arrow}</a>`
      : `<span class="btn btn--primary" aria-disabled="true">Email me <span class="ph">[PERSONAL EMAIL]</span></span>`;
    const [first, ...rest] = C.title.split(" ");
    return `
      <div class="wrap">
        <div class="contact reveal">
          <h2>${esc(first)}<br><span class="accent">${esc(rest.join(" "))}.</span></h2>
          <div class="contact__body">
            <p>${esc(C.line)}</p>
            <div class="btn-row">${emailBtn}</div>
            ${S.settings.formEndpoint ? contactForm(S.settings.formEndpoint) : ""}
            ${contactLinks()}
          </div>
        </div>
      </div>`;
  }

  Object.assign(window.UI, {
    home: { hero, proof, work, services, experience, writing, built, tools, about, contact },
    testimonials,
    readAction
  });
})();
