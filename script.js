/* Tegania Solutions — interactions */
(() => {
  // Tells the inline head script that JS is running (the services accordion collapses only when it is)
  window.__tegania = true;
  document.documentElement.classList.add("js");
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* ---------- Year ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Nav: scrolled state, active link ---------- */
  const nav = $("#nav");
  // Nav stays visible at all times; it only gains a bottom rule once the page is scrolled
  let scrolled = false;
  const onScroll = () => {
    const now = scrollY > 20;
    if (now !== scrolled) { scrolled = now; nav.classList.toggle("is-scrolled", now); }
  };

  // Watch every section (hero, FAQ and contact included) so the underline clears when the
  // visitor is somewhere the nav has no link for, instead of sticking on the last one
  const links = $$(".nav__links a");
  const sectionIO = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${e.target.id}`));
      }
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  $$("main > section[id]").forEach((s) => sectionIO.observe(s));

  /* ---------- Mobile menu ---------- */
  const toggle = $(".nav__toggle");
  const menu = $("#mobile-menu");
  const behindMenu = [$("main"), $(".footer")];
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    nav.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    // Keyboard and screen-reader users stay inside the open menu
    behindMenu.forEach((el) => { el.inert = open; });
  };
  toggle.addEventListener("click", () => setMenu(!isOpen()));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) { setMenu(false); toggle.focus(); }
  });
  // The toggle shows below 1024px (see styles.css), so close the menu when the window grows past it
  matchMedia("(min-width: 1024px)").addEventListener("change", (e) => e.matches && setMenu(false));

  /* ---------- Paint-chip strip: choose chips to pick services; see what gets built ---------- */
  const chips = $$(".swatch .chip");
  const result = $(".result");
  const views = $$(".rv", result);
  const capName = $("[data-cap-name]");
  const capText = $("[data-cap-text]");
  const picksOut = $("[data-picks]");
  const quick = $("#quick-form");
  const leads = [
    "A logo and look people recognise and remember.",
    "A fast, clear site that gets people to call, book or visit.",
    "Take appointments or sell online, right from your website.",
    "Hosting, updates and help long after launch.",
  ];
  const picked = () => chips.filter((c) => c.getAttribute("aria-pressed") === "true");
  const nameOf = (c) => $(".chip__name", c).textContent;
  const show = (i) => {
    result.dataset.view = String(i);
    views.forEach((v, n) => v.classList.toggle("is-on", n === i));
    capName.textContent = nameOf(chips[i]);
    capText.textContent = leads[i];
  };
  const updatePicks = () => {
    const names = picked().map(nameOf);
    picksOut.textContent = names.length ? names.join(", ") : "none yet. Choose a service chip";
  };
  chips.forEach((chip, i) =>
    chip.addEventListener("click", () => {
      const on = chip.getAttribute("aria-pressed") !== "true";
      chip.setAttribute("aria-pressed", String(on));
      // The preview follows the chip just chosen; un-picking it falls back to another pick
      const still = picked();
      if (on) show(i);
      else if (still.length) show(chips.indexOf(still[still.length - 1]));
      updatePicks();
    })
  );

  /* ---------- Quick start: carry the picks and email into the full enquiry ---------- */
  const qErr = $("#q-email-err");
  const qEmail = quick.elements.email;
  const clearQuickError = () => {
    quick.classList.remove("is-invalid");
    qEmail.setAttribute("aria-invalid", "false");
    qErr.textContent = "";
  };
  quick.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = qEmail.value.trim();
    if (email && !EMAIL_RE.test(email)) {
      quick.classList.add("is-invalid");
      qEmail.setAttribute("aria-invalid", "true");
      qErr.textContent = "That email looks incomplete. Check for a typo?";
      qEmail.focus();
      return;
    }
    clearQuickError();
    const values = picked().map((c) => c.dataset.value);
    const names = picked().map(nameOf);
    const contact = $("#contact-form");
    $$('input[name="interest"]', contact).forEach((b) => { b.checked = values.includes(b.value); });
    if (email) contact.elements.email.value = email;
    const note = $(".form__picked", contact);
    note.textContent = (names.length ? "You picked " + names.join(", ") + ". " : "") +
      "Add your name and a line about your business, and we'll take it from there.";
    note.hidden = false;
    // Screen readers hear the note with the first field, instead of a racing live region
    contact.elements.name.setAttribute("aria-describedby", "f-picked f-name-err");
    $("#contact").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    // Land the visitor on the first field they still need to fill in
    const next = [contact.elements.name, contact.elements.email, contact.elements.message].find((f) => !f.value.trim());
    setTimeout(() => (next || contact.elements.message).focus({ preventScroll: true }), reduceMotion ? 0 : 600);
  });
  qEmail.addEventListener("input", () => { if (quick.classList.contains("is-invalid")) clearQuickError(); });

  /* ---------- Services accordion ---------- */
  $$(".service").forEach((item) => {
    const btn = $(".service__row", item);
    btn.addEventListener("click", () => {
      // Panels open independently, so visitors can compare services
      const open = !item.classList.contains("is-open");
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  /* ---------- Contact form ---------- */
  const form = $("#contact-form");
  const status = $(".form__status", form);
  const pickedNote = $(".form__picked", form);
  // Address used for the "email us directly" fallback link
  const TO = "nasser@tegania.com";
  // Enquiries are delivered by FormSubmit (formsubmit.co) to nasser@tegania.com.
  // LAUNCH STEP: after activating the form on tegania.com, FormSubmit emails a random alias
  // (e.g. "a1b2c3d4e5f6..."). Paste it into FORM_ALIAS so the real address isn't exposed in
  // the request and can't be used to send to the inbox directly. Until then the address is
  // used, which is also how FormSubmit's first activation email gets triggered.
  const FORM_ALIAS = "";
  const FORM_ID = FORM_ALIAS || TO;
  const ENDPOINT = `https://formsubmit.co/ajax/${FORM_ID}`;
  const submitBtn = $('button[type="submit"]', form);
  const submitLabel = $("span", submitBtn);
  // Spam: FormSubmit's captcha page can't be used with this in-page (AJAX) form, so bots are
  // filtered here instead: the hidden honeypot field, plus a minimum time on the page.
  const loadedAt = Date.now();
  const MIN_FILL_MS = 2500;
  const MAILTO_BODY_MAX = 1500; // long mailto: links can be cut off by email apps

  // Builds the "send it by email instead" message with DOM nodes, never innerHTML,
  // so nothing a visitor types can ever be read as markup.
  const showFallback = (subject, body, lead) => {
    status.className = "form__status is-err";
    status.textContent = lead + " ";
    const a = document.createElement("a");
    const shortBody = body.length > MAILTO_BODY_MAX ? body.slice(0, MAILTO_BODY_MAX) + "…" : body;
    a.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(shortBody)}`;
    a.textContent = "Send it by email instead";
    const addr = document.createElement("strong");
    addr.className = "form__addr";
    addr.textContent = TO;
    status.append(a, " (we've filled it in for you), or write to ", addr, ".");
  };

  const labelOf = (input) => $(`label[for="${input.id}"]`, form).textContent.trim();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (submitBtn.getAttribute("aria-disabled") === "true") return; // already sending
    const data = new FormData(form);
    // Each required field gets its own message next to it (not just a red line)
    const checks = {
      name: (v) => (v.trim() ? "" : "Please add your name."),
      email: (v) =>
        !v.trim() ? "Please add your email so we can reply."
        : EMAIL_RE.test(v.trim()) ? "" : "That email looks incomplete. Check for a typo?",
      message: (v) => (v.trim() ? "" : "Please tell us a little about your project."),
    };
    const bad = [];
    Object.entries(checks).forEach(([n, check]) => {
      const input = form.elements[n];
      const msg = check(input.value);
      const field = input.closest(".field");
      field.classList.toggle("is-invalid", !!msg);
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      $(".field__err", field).textContent = msg;
      if (msg) bad.push(input);
    });
    if (bad.length) {
      status.className = "form__status is-err";
      status.textContent = `Please check: ${bad.map(labelOf).join(", ")}.`;
      bad[0].focus();
      return;
    }
    const interests = data.getAll("interest").join(", ") || "—";
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Interested in: ${interests}`,
      `Budget: ${data.get("budget") || "Not sure yet"}`,
      "",
      data.get("message"),
    ].join("\n");
    const subject = `New project enquiry — ${data.get("name")}`;

    // Too fast to be typed by hand: ask a real person to simply press Send again.
    if (Date.now() - loadedAt < MIN_FILL_MS) {
      status.className = "form__status is-err";
      status.textContent = "That was quicker than our spam filter expects. Wait a couple of seconds and press Send again.";
      return;
    }
    // Honeypot filled: almost always a bot. A real person whose browser autofilled the
    // hidden field still gets a way through: the pre-filled email link (bots don't click it).
    if (data.get("_honey")) {
      showFallback(subject, body, "We couldn't send that from this page.");
      return;
    }

    // aria-disabled (not disabled) keeps keyboard focus on the button while it sends
    submitBtn.setAttribute("aria-disabled", "true");
    submitLabel.textContent = "Sending…";
    status.className = "form__status";
    status.textContent = "Sending your enquiry…";

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        // A stalled connection falls through to the email fallback instead of hanging
        signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined,
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          interested_in: interests,
          budget: data.get("budget") || "Not sure yet",
          message: data.get("message"),
          _subject: subject,
          _replyto: data.get("email"),
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = await res.json().catch(() => ({}));
      // Form not activated on this domain yet: FormSubmit holds the message and emails the owner an
      // activation link. Treat it like a failure for the visitor so their enquiry still reaches us by email.
      if (/activat/i.test(json.message || "")) throw new Error("not-activated");
      if (!res.ok || json.success === false || json.success === "false") throw new Error(json.message || res.status);

      form.reset();
      pickedNote.hidden = true;
      status.className = "form__status is-ok";
      status.textContent = "Thank you! Your enquiry is on its way. We'll reply by email with next steps as soon as we can.";
    } catch (err) {
      // Network or service problem: fall back to the visitor's email app so the lead isn't lost
      showFallback(subject, body, "Your message couldn't be sent from this page.");
    } finally {
      submitBtn.removeAttribute("aria-disabled");
      submitLabel.textContent = "Send enquiry";
    }
  });
  $$("input, textarea", form).forEach((el) =>
    el.addEventListener("input", () => {
      const field = el.closest(".field");
      if (!field || !field.classList.contains("is-invalid")) return;
      field.classList.remove("is-invalid");
      el.setAttribute("aria-invalid", "false");
      const err = $(".field__err", field);
      if (err) err.textContent = "";
    })
  );

  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
