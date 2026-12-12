/* Shared helpers for the page scripts: escaping, placeholders, line drawings, small markup pieces. */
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

  /* Single-colour line drawings (24 x 24, the current text colour), for the hero words and the cards */
  const GLYPHS = {
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    compass: '<circle cx="12" cy="12" r="9.5"/><path d="m15.8 8.2-2 5.6-5.6 2 2-5.6Z"/>',
    calendar: '<rect x="3.5" y="4.5" width="17" height="16" rx="2"/><path d="M16 2.5v4M8 2.5v4M3.5 10h17"/>',
    book: '<path d="M2.5 4.5h6a3.5 3.5 0 0 1 3.5 3.5v12a2.6 2.6 0 0 0-2.6-2.6H2.5Z"/><path d="M21.5 4.5h-6A3.5 3.5 0 0 0 12 8v12a2.6 2.6 0 0 1 2.6-2.6h6.9Z"/>',
    whatsapp: '<path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.3Z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2.1-1-1 .8a5 5 0 0 1-2.6-2.6l.8-1-1-2.1Z"/>'
  };
  const glyph = (name, cls = "glyph") =>
    GLYPHS[name]
      ? `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLYPHS[name]}</svg>`
      : "";

  const intLink = (href, text) => `<a class="link" href="${esc(href)}">${esc(text)}</a>`;

  const extLink = (url, text, cls = "link") =>
    `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;

  const mailto = () => (isSet(S.person.email) ? `mailto:${S.person.email}` : null);

  window.UI = { S, doc, ROOT, PH, esc, t, isSet, visible, caseUrl, pad, glyph, extLink, intLink, mailto };
})();
