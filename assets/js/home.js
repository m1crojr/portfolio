/* Home page sections. */
(function () {
  "use strict";

  const { S, ROOT, esc, t, isSet, visible, caseUrl, pad, icon, label, extLink, mailto } = window.UI;

  /* ---------- Home sections ---------- */

  function hero() {
    const h = S.hero;
    const p = S.person;
    const words = esc(h.headline).replace(/trusted\.$/, '<span class="hl">trusted.</span>');
    const photo = p.headshot
      ? `<div class="portrait__frame"><img src="${ROOT}${esc(p.headshot)}" alt="Portrait of ${esc(p.name)}" width="800" height="800" fetchpriority="high"></div>`
      : `<div class="portrait__frame ph-box">${esc(p.headshotPlaceholder)}</div>`;
    return `
      <div class="wrap">
        <div data-enter>
          <p class="hero__eyebrow">${esc(h.eyebrow)}</p>
          <h1>${words}</h1>
          <p class="hero__sub">${esc(h.subline)}</p>
          <div class="btn-row">
            <a class="btn btn--primary" href="#work">${esc(h.primary)} ${icon.down}</a>
            <a class="btn btn--ghost" href="${ROOT}${S.settings.resume}">${esc(h.secondary)}</a>
          </div>
          <p class="hero__note"><span class="dot" aria-hidden="true"></span>${esc(h.note)}</p>
        </div>
        <div class="portrait" data-enter>
          ${photo}
          <p class="portrait__tag"><strong>380+</strong><span>blogs shipped since Feb 2024</span></p>
        </div>
      </div>`;
  }

  function proof() {
    const tiles = S.proof.stats
      .map((s) => `<li class="stat"><span class="stat__num">${esc(s.value)}</span><span class="stat__label">${esc(s.label)}</span></li>`)
      .join("");
    return `
      <div class="wrap reveal">
        <h2 class="visually-hidden" id="proof-title">Results in numbers</h2>
        <ul class="stats" aria-labelledby="proof-title">${tiles}</ul>
        <p class="footnote">${esc(S.proof.footnote)}</p>
      </div>`;
  }

  /* "5.8M impressions in 2026" -> big "5.8M", small "impressions in 2026" */
  function headlineParts(text) {
    const m = text.match(/^([+]?[\d.,]+[A-Za-z%+]*)\s+(.*)$/);
    return m ? { big: m[1], small: m[2] } : { big: "", small: text };
  }

  function caseCard(c, i) {
    const h = headlineParts(c.headline);
    return `
      <a class="case-card reveal" href="${caseUrl(c)}">
        <div class="case-card__top"><span class="case-card__idx">${pad(i + 1)}</span><span>${esc(c.facts[0].value)}</span></div>
        <div class="case-card__body">
          <h3>${esc(c.title)}</h3>
          <p>${esc(c.card)}</p>
        </div>
        <div class="case-card__result">${h.big ? `<span class="case-card__num">${esc(h.big)}</span>` : ""}<span class="case-card__what">${t(h.small)}</span></div>
        <div class="case-card__foot">
          <span class="case-card__cta">Read the case study</span>
          <span class="case-card__arrow" aria-hidden="true">${icon.arrow.replace('class="arr" ', "")}</span>
        </div>
      </a>`;
  }

  function work() {
    return `
      <div class="wrap">
        <div class="section__head section__head--split reveal">
          <div>${label("01", "Work")}<h2 class="h2" id="work-title">${esc(S.work.title)}</h2></div>
          <p class="lead">${esc(S.work.intro)}</p>
        </div>
        <div class="cases">${S.caseStudies.map(caseCard).join("")}</div>
      </div>`;
  }

  function services() {
    const blocks = S.services.blocks
      .map((b, i) => `<li class="service"><span class="service__num">${pad(i + 1)}</span><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></li>`)
      .join("");
    const tags = S.services.skills.map((s) => `<li class="tag">${esc(s)}</li>`).join("");
    return `
      <div class="wrap">
        <div class="section__head reveal">${label("02", "Services")}<h2 class="h2">${esc(S.services.title)}</h2></div>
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
    const points = r.points.map((p) => `<li>${t(p)}</li>`).join("");
    return `
      <li class="role reveal">
        <div class="role__meta"><span class="role__dates">${esc(r.dates)}</span><span>${esc(r.place)}</span></div>
        <div>
          <h3>${esc(r.title)}</h3>
          <p class="role__company">${esc(r.company)}</p>
          ${brands}
          <ul class="bullets">${points}</ul>
        </div>
      </li>`;
  }

  function experience() {
    const E = S.experience;
    const edu = E.education.map((e) => `<li>${t(e)}</li>`).join("");
    return `
      <div class="wrap">
        <div class="section__head reveal">${label("03", "Experience")}<h2 class="h2">${esc(E.title)}</h2></div>
        <ol class="timeline" role="list">${E.roles.map(role).join("")}</ol>
        <div class="edu reveal"><h3>Education</h3><ul>${edu}</ul></div>
      </div>`;
  }

  function readAction(item) {
    return item.url ? extLink(item.url, "Read", "link post__link") : t(item.placeholder || "[ADD LINK]");
  }

  function postCard(item) {
    return `
      <li class="post reveal">
        <p class="post__meta"><span class="post__brand">${esc(item.brand)}</span><span class="post__topic">${esc(item.topic)}</span></p>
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
        <div class="section__head section__head--split reveal">
          <div>${label("04", "Writing")}<h2 class="h2">${esc(S.writing.title)}</h2></div>
          <p class="lead">${esc(S.writing.intro)}</p>
        </div>
        <ul class="writing-grid" role="list">${featuredPosts().map(postCard).join("")}</ul>
        <p class="section__more"><a class="btn btn--ghost" href="${ROOT}writing.html">See all writing ${icon.arrow}</a></p>
      </div>`;
  }

  function flowDiagram(steps) {
    const nodes = steps.map((x, i) => `<li class="flow__node${i === 1 ? " flow__node--hub" : ""}">${esc(x)}</li>`).join("");
    return `<ol class="flow" role="list" aria-label="Workflow: ${esc(steps.join(", then "))}">${nodes}</ol>`;
  }

  function buildShot(b) {
    if (b.flow) return `<div class="build__shot build__shot--flow">${flowDiagram(b.flow)}</div>`;
    if (b.image) {
      return `<div class="build__shot"><img src="${ROOT}${esc(b.image)}" alt="${esc(b.title)}" width="1280" height="720" loading="lazy"></div>`;
    }
    const ph = b.placeholder ? `<div class="ph-box">${esc(b.placeholder)}</div>` : "";
    return `<div class="build__shot build__shot--framed"><div class="chrome" aria-hidden="true"><i></i><i></i><i></i></div>${ph}</div>`;
  }

  function buildCard(b) {
    const link = b.url ? extLink(b.url, "Open the project") : "";
    return `
      <li class="build reveal">
        ${buildShot(b)}
        <div class="build__body"><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p>${link}</div>
      </li>`;
  }

  function built() {
    const B = S.built;
    return `
      <div class="wrap">
        <div class="section__head section__head--split reveal">
          <div>${label("05", "Projects")}<h2 class="h2">${esc(B.title)}</h2></div>
          <p class="lead">${esc(B.intro)}</p>
        </div>
        <ul class="built" role="list">${B.items.filter(visible).map(buildCard).join("")}</ul>
      </div>`;
  }

  function tools() {
    const groups = S.tools.groups
      .map((g) => `<li class="tools__group"><h3>${esc(g.name)}</h3><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></li>`)
      .join("");
    return `
      <div class="wrap">
        <div class="section__head reveal">${label("06", "Toolkit")}<h2 class="h2">${esc(S.tools.title)}</h2></div>
        <ul class="tools reveal" role="list">${groups}</ul>
      </div>`;
  }

  function about() {
    const A = S.about;
    const p = S.person;
    const photo = p.headshot
      ? `<div class="about__photo"><img src="${ROOT}${esc(p.headshot)}" alt="${esc(p.name)}" width="800" height="1000" loading="lazy"></div>`
      : `<div class="about__photo ph-box">${esc(p.headshotPlaceholder)}</div>`;
    const paras = A.paragraphs.map((x) => `<p>${esc(x)}</p>`).join("");
    const personal = visible(A.personal) ? `<p>${t(A.personal.text)}</p>` : "";
    return `
      <div class="wrap">
        <div class="section__head reveal">${label("07", "About")}<h2 class="h2">${esc(A.title)}</h2></div>
        <div class="about reveal">${photo}<div class="about__text">${paras}${personal}</div></div>
      </div>`;
  }

  function testimonials() {
    const T = S.testimonials;
    const quotes = T.items
      .map((q) => `<figure class="quote"><blockquote>${t(q.quote)}</blockquote><figcaption>${t(q.name)}, ${t(q.title)}, ${t(q.company)}</figcaption></figure>`)
      .join("");
    return `
      <div class="wrap">
        <div class="section__head reveal">${label("", "Testimonials")}<h2 class="h2">${esc(T.title)}</h2></div>
        <div class="quotes reveal">${quotes}</div>
      </div>`;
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

  function contactList() {
    const p = S.person;
    const em = mailto() ? `<a href="${esc(mailto())}">${esc(p.email)}</a>` : t(p.email);
    const li = isSet(p.linkedin) ? `<a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn profile</a>` : t(p.linkedin);
    const phone = visible(p.phone) ? `<li><span>Phone or WhatsApp</span>${t(p.phone.value)}</li>` : "";
    return `
      <ul class="contact__list">
        <li><span>Email</span>${em}</li>
        <li><span>LinkedIn</span>${li}</li>
        ${phone}
        <li><span>Resume</span><a href="${ROOT}${S.settings.resume}">resume.pdf</a></li>
      </ul>`;
  }

  function contact() {
    const C = S.contact;
    const email = mailto();
    const emailBtn = email
      ? `<a class="btn btn--primary" href="${esc(email)}">Email me ${icon.arrow}</a>`
      : `<span class="btn btn--primary" aria-disabled="true">Email me <span class="ph">[PERSONAL EMAIL]</span></span>`;
    const form = S.settings.formEndpoint ? contactForm(S.settings.formEndpoint) : "";
    return `
      <div class="wrap">
        <div class="contact reveal">
          ${label("08", "Contact")}
          <h2>${esc(C.title)}</h2>
          <p>${esc(C.line)}</p>
          <div class="btn-row">${emailBtn}<a class="btn btn--ghost" href="${ROOT}${S.settings.resume}">Download resume</a></div>
          ${form}
          ${contactList()}
        </div>
      </div>`;
  }

  Object.assign(window.UI, { home: { hero, proof, work, services, experience, writing, built, tools, about, contact }, testimonials, readAction });
})();
