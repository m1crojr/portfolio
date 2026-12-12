/* The contact flow in the footer: one question at a time (what you need, how big, your WhatsApp
   number), a step count and a Back button. The answers go to a Google Sheet through an Apps Script
   web app (settings.sheetEndpoint), and a WhatsApp link carries the same answers as a message.
   Copy and options live in content.js (contact.steps). */
(function () {
  "use strict";

  const { S, esc, isSet } = window.UI;
  const C = S.contact;
  const Q = C.steps;
  const TOTAL = 3;
  const CODES = [
    ["+91", "India"], ["+1", "US / Canada"], ["+44", "UK"], ["+971", "UAE"], ["+61", "Australia"],
    ["+65", "Singapore"], ["+49", "Germany"], ["+31", "Netherlands"], ["+966", "Saudi Arabia"],
    ["+974", "Qatar"], ["+27", "South Africa"], ["+64", "New Zealand"]
  ];

  const pills = (name, options) =>
    options
      .map((o) => `<button type="button" class="pill" data-pick="${name}" data-value="${esc(o)}" aria-pressed="false">${esc(o)}</button>`)
      .join("");

  const field = (id, label, input, error) =>
    `<div class="field"><label for="${id}">${label}</label>${input}${error === undefined ? "" : `<p class="field__error" id="${id}-err" hidden>${error}</p>`}</div>`;

  const next = '<div class="btn-row"><button type="button" class="btn btn--primary" data-cf-next>Next</button></div>';
  const back = '<button type="button" class="cf__back link" data-cf-back>Back</button>';

  function contactFlow() {
    const codes = CODES.map(([c, n]) => `<option value="${c}"${c === Q.phone.defaultCode ? " selected" : ""}>${c} ${esc(n)}</option>`).join("");
    return `<div class="cf" data-cf>
      <div class="cf__bar"><p class="cf__count t-label" data-cf-count>Step 1 of ${TOTAL}</p><div class="cf__track" aria-hidden="true"><span class="cf__fill" data-cf-fill></span></div></div>
      <p class="sr-only" role="status" aria-live="polite" data-cf-live></p>
      <form class="cf__form" novalidate data-cf-form>
        <fieldset class="cf__step" data-step="1">
          <legend class="cf__q" tabindex="-1">${esc(Q.need.question)}</legend>
          <div class="pills">${pills("need", Q.need.options)}</div>
          <div class="cf__extra" data-cf-other hidden>
            ${field("cf-other", esc(Q.need.otherLabel), '<input id="cf-other" name="other" type="text" maxlength="200" aria-describedby="cf-other-err">', "Write a few words about what you need.")}
            ${next}
          </div>
        </fieldset>
        <fieldset class="cf__step" data-step="2" hidden>
          <legend class="cf__q" tabindex="-1" data-cf-q2>${esc(Q.size.question)}</legend>
          <div class="pills" data-cf-sizes>${pills("size", Q.size.options)}</div>
          <div class="cf__extra" data-cf-role hidden>
            ${field("cf-role", esc(Q.size.roleLabel), '<input id="cf-role" name="role" type="text" maxlength="120" aria-describedby="cf-role-err">', "Write the role title.")}
            ${next}
          </div>
          ${back}
        </fieldset>
        <fieldset class="cf__step" data-step="3" hidden>
          <legend class="cf__q" tabindex="-1">${esc(Q.phone.question)}</legend>
          <div class="cf__phone">
            ${field("cf-code", "Country code", `<select id="cf-code" name="code" autocomplete="tel-country-code">${codes}</select>`)}
            ${field("cf-num", "WhatsApp number", '<input id="cf-num" name="number" type="tel" inputmode="numeric" autocomplete="tel-national" required aria-describedby="cf-num-err">', "")}
          </div>
          ${field("cf-name", "Your name (optional)", '<input id="cf-name" name="name" type="text" autocomplete="name" maxlength="80">')}
          <div class="btn-row"><button type="submit" class="btn btn--primary">${esc(C.send)} →</button>${back}</div>
          <p class="form__status" role="status" data-cf-status></p>
        </fieldset>
      </form>
      <div class="cf__done" data-cf-done hidden><p class="cf__q" tabindex="-1">${esc(C.thanks)}</p></div>
      <p class="cf__direct" data-cf-direct></p>
    </div>`;
  }

  /* +91 numbers are 10 digits starting 6 to 9; others 6 to 14 digits */
  function checkNumber(code, raw) {
    const digits = raw.replace(/[\s()-]/g, "");
    if (!digits) return "Write your WhatsApp number.";
    if (!/^\d+$/.test(digits)) return "Use digits only, without the country code.";
    if (code === "+91" && !/^[6-9]\d{9}$/.test(digits)) return "An Indian mobile number has 10 digits and starts with 6, 7, 8 or 9.";
    if (digits.length < 6 || digits.length > 14) return "That number looks too short or too long.";
    return "";
  }

  class Flow {
    constructor(box) {
      this.box = box;
      this.form = box.querySelector("[data-cf-form]");
      this.steps = [...box.querySelectorAll(".cf__step")];
      this.live = box.querySelector("[data-cf-live]");
      this.status = box.querySelector("[data-cf-status]");
      this.direct = box.querySelector("[data-cf-direct]");
      this.answers = { need: "", other: "", size: "", role: "" };
      this.step = 1;
    }

    $(sel) { return this.box.querySelector(sel); }
    isRole() { return this.answers.need === Q.size.roleTrigger; }
    isOther() { return this.answers.need === Q.need.other; }

    bind() {
      this.box.addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;
        if (btn.dataset.pick) this.pick(btn);
        else if (btn.hasAttribute("data-cf-next")) this.advance();
        else if (btn.hasAttribute("data-cf-back")) this.show(this.step - 1);
      });
      /* Enter in a text box: Next on steps 1 and 2, Send on step 3 */
      this.form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (this.step < TOTAL) this.advance();
        else this.send();
      });
      this.$("#cf-name").addEventListener("input", () => this.renderDirect());
      this.renderDirect();
    }

    summary() {
      const a = this.answers;
      const need = this.isOther() && a.other ? `${a.need}: ${a.other}` : a.need;
      const size = this.isRole() ? (a.role ? `Role: ${a.role}` : "") : a.size;
      const name = this.$("#cf-name").value.trim();
      return [need && `I need: ${need}`, size && `Size: ${size}`, name && `Name: ${name}`].filter(Boolean).join("\n");
    }

    renderDirect() {
      const wa = S.person.whatsapp;
      if (!isSet(wa)) {
        const ph = document.createElement("span");
        ph.className = "ph";
        ph.textContent = wa;
        this.direct.replaceChildren(`${C.direct}: `, ph);
        return;
      }
      const text = this.summary() || `Hi ${S.person.name.split(" ")[0]},`;
      const a = document.createElement("a");
      a.className = "link";
      a.href = `https://wa.me/${wa.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = C.direct;
      this.direct.replaceChildren(a);
    }

    show(n) {
      this.step = n;
      this.steps.forEach((s) => { s.hidden = Number(s.dataset.step) !== n; });
      if (n === 2) {
        const role = this.isRole();
        this.$("[data-cf-q2]").textContent = role ? Q.size.roleQuestion : Q.size.question;
        this.$("[data-cf-sizes]").hidden = role;
        this.$("[data-cf-role]").hidden = !role;
      }
      this.$("[data-cf-count]").textContent = `Step ${n} of ${TOTAL}`;
      this.$("[data-cf-fill]").style.width = `${(n / TOTAL) * 100}%`;
      const q = this.steps[n - 1].querySelector(".cf__q");
      this.live.textContent = `Step ${n} of ${TOTAL}: ${q.textContent}`;
      q.focus();
      this.renderDirect();
    }

    setError(id, msg) {
      const el = this.$(`#${id}`);
      const err = this.$(`#${id}-err`);
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      err.textContent = msg;
      err.hidden = !msg;
      if (msg) el.focus();
      return !msg;
    }

    /* the Next button under a step's text box */
    advance() {
      const key = this.step === 1 ? "other" : "role";
      const id = `cf-${key}`;
      this.answers[key] = this.$(`#${id}`).value.trim();
      const msg = this.step === 1 ? "Write a few words about what you need." : "Write the role title.";
      if (this.setError(id, this.answers[key] ? "" : msg)) this.show(this.step + 1);
    }

    pick(btn) {
      const name = btn.dataset.pick;
      this.box.querySelectorAll(`[data-pick="${name}"]`).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      this.answers[name] = btn.dataset.value;
      if (name !== "need") return this.show(3);
      this.$("[data-cf-other]").hidden = !this.isOther();
      if (this.isOther()) return this.$("#cf-other").focus();
      return this.show(2);
    }

    payload(code, number) {
      const a = this.answers;
      return new URLSearchParams({
        need: a.need, other: a.other, size: this.isRole() ? "" : a.size, role: this.isRole() ? a.role : "",
        whatsapp: `${code} ${number.replace(/[\s()-]/g, "")}`, name: this.$("#cf-name").value.trim(), page: location.href
      });
    }

    async send() {
      const code = this.$("#cf-code").value;
      const number = this.$("#cf-num").value;
      if (!this.setError("cf-num", checkNumber(code, number))) return;
      const end = S.settings.sheetEndpoint;
      if (!isSet(end)) {
        this.status.textContent = "Sending isn't set up yet. Please use the WhatsApp link below.";
        return;
      }
      this.status.textContent = "Sending…";
      try {
        /* Apps Script answers without CORS headers, so the reply cannot be read; a network failure still throws */
        await fetch(end, { method: "POST", mode: "no-cors", body: this.payload(code, number) });
      } catch {
        this.status.textContent = "That didn't send. Your answers are kept: try again, or use the WhatsApp link below.";
        return;
      }
      this.done();
    }

    done() {
      this.form.hidden = true;
      this.$(".cf__bar").hidden = true;
      const done = this.$("[data-cf-done]");
      done.hidden = false;
      this.live.textContent = C.thanks;
      done.querySelector(".cf__q").focus();
    }
  }

  function initContact(root) {
    const box = root.querySelector("[data-cf]");
    if (box) new Flow(box).bind();
  }

  Object.assign(window.UI, { contactFlow, initContact });
})();
