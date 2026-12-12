/* Shared helpers for the page scripts: escaping, placeholders, icons, small markup pieces. */
(function () {
  "use strict";

  const S = window.SITE;
  const doc = document.documentElement;
  const ROOT = doc.dataset.root || "";
  const PH = /\[[^\]]+\]/;

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* Escapes text and outlines every [PLACEHOLDER] in it. */
  const t = (s) => esc(s).replace(/\[[^\]]+\]/g, (m) => `<span class="ph">${m}</span>`);

  const isSet = (v) => Boolean(v) && !PH.test(v);
  const visible = (item) => item.show !== false && item.confirmed !== false;
  const caseUrl = (c) => `${ROOT}work/${c.slug}.html`;
  const pad = (n) => String(n).padStart(2, "0");

  const icon = {
    arrow: '<svg class="arr" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    out: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    down: '<svg class="arr" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    up: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    menu: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 6h14M3 14h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    rise: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 12l4-4 3 3 5-6M10 5h4v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* "Selected work" -> "Selected <span class=accent>work.</span>"; a one-word title stays plain. */
  const heading = (text) => {
    const words = String(text).split(" ");
    if (words.length < 2) return esc(text);
    const last = words.pop();
    return `${esc(words.join(" "))} <span class="accent">${esc(last)}.</span>`;
  };

  const intLink = (href, text) => `<a class="link" href="${esc(href)}">${esc(text)} ${icon.out}</a>`;

  const extLink = (url, text, cls = "link") =>
    `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(text)} ${icon.out}</a>`;

  const mailto = () => (isSet(S.person.email) ? `mailto:${S.person.email}` : null);

  window.UI = { S, doc, ROOT, PH, esc, t, isSet, visible, caseUrl, pad, icon, heading, extLink, intLink, mailto };
})();
