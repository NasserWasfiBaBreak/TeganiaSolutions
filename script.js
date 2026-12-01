/* Tegania Solutions — interactions */
(() => {
  // Tells the inline head script that JS is running (the services accordion collapses only when it is)
  window.__tegania = true;
  document.documentElement.classList.add("js");
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Year ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Nav: scrolled state, active link ---------- */
  const nav = $("#nav");
  // Nav stays visible at all times; it only gains a bottom rule once the page is scrolled
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", scrollY > 20);
  };

  // Watch every section (hero, FAQ and contact included) so the dot clears when the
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
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    nav.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  matchMedia("(min-width: 901px)").addEventListener("change", (e) => e.matches && setMenu(false));

  /* ---------- Paint-chip strip: pick a chip, see what gets built ---------- */
  const swatch = $(".swatch");
  const chips = $$(".chip", swatch);
  const pulledName = $("[data-pulled-name]", swatch);
  const pulledCode = $("[data-pulled-code]", swatch);
  const views = $$(".result__view", swatch);
  const quick = $("#quick-form");
  const pick = (i) => {
    const chip = chips[i];
    swatch.classList.add("is-live"); // slide only once someone picks, never during load or resize
    swatch.dataset.pick = String(i);
    chips.forEach((c, n) => c.setAttribute("aria-pressed", String(n === i)));
    pulledName.textContent = $(".chip__name", chip).textContent;
    pulledCode.textContent = $(".chip__code", chip).textContent;
    views.forEach((v, n) => v.classList.toggle("is-on", n === i));
  };
  chips.forEach((chip, i) =>
    chip.addEventListener("click", () => {
      pick(i);
      // Picking a chip also ticks that service in the quick-start card
      const box = $$('input[name="interest"]', quick).find((b) => b.value === chip.dataset.value);
      if (box) box.checked = true;
    })
  );

  /* ---------- Quick start: carry the picks into the full enquiry ---------- */
  quick.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = quick.elements.email.value.trim();
    const picked = $$('input[name="interest"]:checked', quick).map((b) => b.value);
    const contact = $("#contact-form");
    $$('input[name="interest"]', contact).forEach((b) => { if (picked.includes(b.value)) b.checked = true; });
    if (email) contact.elements.email.value = email;
    $("#contact").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    // Land the visitor on the first field they still need to fill in
    setTimeout(() => contact.elements.name.focus({ preventScroll: true }), reduceMotion ? 0 : 600);
  });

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
  // Address used for the "email us directly" fallback link
  const TO = "nasser@tegania.com";
  // Enquiries are delivered by FormSubmit (formsubmit.co) to nasser@tegania.com.
  // LAUNCH STEP: after activating the form on tegania.com, FormSubmit emails a random alias
  // (e.g. "a1b2c3d4e5f6..."). Paste it into FORM_ALIAS so the real address isn't exposed in
  // the page and harvested by spammers. Until then the address itself is used.
  const FORM_ALIAS = "";
  const FORM_ID = FORM_ALIAS || TO;
  const ENDPOINT = `https://formsubmit.co/ajax/${FORM_ID}`;
  const submitBtn = $('button[type="submit"]', form);
  // Spam: FormSubmit's captcha page can't be used with this in-page (AJAX) form, so bots are
  // filtered here instead — the hidden honeypot field, plus a minimum time on the page.
  const loadedAt = Date.now();
  const MIN_FILL_MS = 2500;
  const fallbackHTML = (subject, body, lead) =>
    `${lead} <a href="mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}" style="text-decoration:underline">Send it by email instead</a> (we've filled it in for you), or write to <strong class="form__addr">${TO}</strong>.`;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    // Each required field gets its own message next to it (not just a red line)
    const checks = {
      name: (v) => (v.trim() ? "" : "Please add your name."),
      email: (v) =>
        !v.trim() ? "Please add your email so we can reply."
        : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "That email looks incomplete. Check for a typo?",
      message: (v) => (v.trim() ? "" : "Please tell us a little about your project."),
    };
    let firstBad = null;
    let badCount = 0;
    Object.entries(checks).forEach(([n, check]) => {
      const input = form.elements[n];
      const msg = check(input.value);
      const field = input.closest(".field");
      field.classList.toggle("is-invalid", !!msg);
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      $(".field__err", field).textContent = msg;
      if (msg) { badCount++; if (!firstBad) firstBad = input; }
    });
    if (firstBad) {
      status.className = "form__status is-err";
      status.textContent = badCount > 1 ? `${badCount} fields need a quick look.` : "One field needs a quick look.";
      firstBad.focus();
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
      status.className = "form__status is-err";
      status.innerHTML = fallbackHTML(subject, body, "We couldn't send that from this page.");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.querySelector("span").textContent = "Sending…";
    status.className = "form__status";
    status.textContent = "";

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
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
      status.className = "form__status is-ok";
      status.textContent = "Thank you! Your enquiry is on its way. We'll reply by email with next steps as soon as we can.";
    } catch (err) {
      // Network or service problem: fall back to the visitor's email app so the lead isn't lost
      status.className = "form__status is-err";
      status.innerHTML = fallbackHTML(subject, body, "Your message couldn't be sent from this page.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.querySelector("span").textContent = "Send enquiry";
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
