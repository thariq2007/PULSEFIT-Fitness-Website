(() => {
  "use strict";

  const config = window.PULSEFIT_CONFIG;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  if (!config) {
    console.error("PULSEFIT_CONFIG is missing. Make sure js/config.js loads before js/script.js.");
    return;
  }

  // Apply editable brand content.
  $("#announcementText").textContent = config.announcement;
  $("#brandName").innerHTML = `${escapeHtml(config.logoText.split("FIT")[0])}<span>FIT</span>`;
  document.title = `${config.brandName} — Built by Discipline. Powered by You.`;
  if (Array.isArray(config.heroHeading) && config.heroHeading.length >= 3) {
    $("#heroHeading").innerHTML = `${escapeHtml(config.heroHeading[0])}<br>${escapeHtml(config.heroHeading[1])}<br><span>${escapeHtml(config.heroHeading[2])}</span>`;
  }
  $("#heroDescription").textContent = config.heroDescription;

  // Render reusable content cards from config.js.
  $("#programGrid").innerHTML = config.programs.map((program, index) => `
    <article class="program-card reveal" style="--card-index:${index}">
      <img src="${safeUrl(program.image)}" alt="${escapeHtml(program.alt)}" loading="lazy">
      <div class="program-shade"></div>
      <div class="program-card-top"><span>${escapeHtml(program.number)}</span><span>${escapeHtml(program.tag)}</span></div>
      <div class="program-card-content">
        <h3>${escapeHtml(program.name)}</h3>
        <p>${escapeHtml(program.description)}</p>
        <a href="#contact" class="card-link" data-program="${escapeHtml(program.name)}">Explore Program <span>↗</span></a>
      </div>
    </article>`).join("");

  $("#trainerGrid").innerHTML = config.trainers.map((trainer, index) => `
    <article class="trainer-card reveal">
      <div class="trainer-photo"><img src="${safeUrl(trainer.image)}" alt="${escapeHtml(trainer.alt)}" loading="lazy"><span>0${index + 1}</span></div>
      <div class="trainer-info"><div><h3>${escapeHtml(trainer.name)}</h3><p>${escapeHtml(trainer.specialty)}</p></div><span class="trainer-arrow">↗</span></div>
      <p class="trainer-bio">${escapeHtml(trainer.bio)}</p>
    </article>`).join("");

  $("#plansGrid").innerHTML = config.plans.map((plan, index) => `
    <article class="plan-card ${plan.popular ? "popular" : ""} reveal">
      ${plan.popular ? '<div class="popular-label">MOST POPULAR <span>✳</span></div>' : ""}
      <div class="plan-top"><span>0${index + 1} / MEMBERSHIP</span><span class="plan-mark">P/F</span></div>
      <h3>${escapeHtml(plan.name)}</h3>
      <p class="plan-description">${escapeHtml(plan.description)}</p>
      <div class="plan-price"><span class="currency">₹</span>${escapeHtml(plan.price)}<small>${escapeHtml(plan.period)}</small></div>
      <ul>${plan.features.map(feature => `<li><span>✓</span>${escapeHtml(feature)}</li>`).join("")}</ul>
      <a href="#contact" class="button ${plan.popular ? "button-lime" : "button-outline"} plan-cta" data-plan="${escapeHtml(plan.name)}">Get Started <span>↗</span></a>
    </article>`).join("");

  $("#testimonialGrid").innerHTML = config.testimonials.map(item => `
    <article class="testimonial-card reveal">
      <div class="testimonial-top"><img src="${safeUrl(item.image)}" alt="${escapeHtml(item.alt)}" loading="lazy"><div><h3>${escapeHtml(item.name)}</h3><span>${escapeHtml(item.detail)}</span></div><strong class="rating">${escapeHtml(item.rating)}</strong></div>
      <blockquote>“${escapeHtml(item.quote)}”</blockquote>
      <span class="quote-mark">“</span>
    </article>`).join("");

  const programSelect = $("#program");
  config.programs.forEach(program => {
    const option = document.createElement("option");
    option.value = program.name;
    option.textContent = program.name;
    programSelect.append(option);
  });
  const otherOption = document.createElement("option");
  otherOption.value = "Membership enquiry";
  otherOption.textContent = "Membership enquiry";
  programSelect.append(otherOption);

  const phoneHref = `tel:${config.contact.phoneLink}`;
  $("#contactPhone").textContent = config.contact.phone;
  $("#contactPhone").href = phoneHref;
  $("#footerPhone").textContent = config.contact.phone;
  $("#footerPhone").href = phoneHref;
  $("#contactEmail").textContent = config.contact.email;
  $("#contactEmail").href = `mailto:${config.contact.email}`;
  $("#footerEmail").textContent = config.contact.email;
  $("#footerEmail").href = `mailto:${config.contact.email}`;
  $("#contactAddress").textContent = config.contact.address;
  $("#socialLinks").innerHTML = config.socials.map(social =>
    `<a href="${safeUrl(social.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(social.name)}">${escapeHtml(social.name)} <span>↗</span></a>`
  ).join("");
  $("#currentYear").textContent = new Date().getFullYear();

  // Mobile navigation.
  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");
  function closeMenu() {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navLinks.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });
  $$(".nav-links a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  // Smooth in-page navigation and preselect program/plan when relevant.
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = $(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (link.dataset.program) {
        programSelect.value = link.dataset.program;
      } else if (link.dataset.plan) {
        programSelect.value = "Membership enquiry";
        const message = $("#message");
        message.value = `I'm interested in the ${link.dataset.plan} membership plan.`;
      }
      closeMenu();
    });
  });

  // Sticky header state, active section link, and back-to-top visibility.
  const header = $(".site-header");
  const backTop = $("#backToTop");
  const sections = $$("main section[id]");
  const navAnchors = $$(".nav-link");
  function updateOnScroll() {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 30);
    backTop.classList.toggle("visible", scrollY > 550);
    let current = "home";
    sections.forEach(section => {
      if (scrollY >= section.offsetTop - 170) current = section.id;
    });
    navAnchors.forEach(anchor => {
      anchor.classList.toggle("active", anchor.getAttribute("href") === `#${current}`);
    });
  }
  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  // Scroll reveal animation.
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(element => revealObserver.observe(element));

  // Frontend-only form validation and success feedback.
  const form = $("#enquiryForm");
  const feedback = $("#formFeedback");
  const fields = ["fullName", "email", "phone", "program"].map(id => $(`#${id}`));

  function setError(input, message) {
    const error = input.parentElement.querySelector(".field-error");
    if (error) error.textContent = message;
    input.classList.toggle("invalid", Boolean(message));
    input.setAttribute("aria-invalid", String(Boolean(message)));
  }
  function validateField(input) {
    const value = input.value.trim();
    let message = "";
    if (input.required && !value) message = "This field is required.";
    else if (input.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "Enter a valid email address.";
    else if (input.id === "fullName" && value.length < 2) message = "Please enter at least 2 characters.";
    else if (input.id === "phone" && value && !/^[0-9+() -]{7,18}$/.test(value)) message = "Enter a valid phone number.";
    setError(input, message);
    return !message;
  }
  fields.forEach(input => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") validateField(input);
    });
    input.addEventListener("change", () => validateField(input));
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      feedback.textContent = "Please check the highlighted fields and try again.";
      feedback.className = "form-feedback error";
      const firstInvalid = fields.find(field => field.getAttribute("aria-invalid") === "true");
      firstInvalid?.focus();
      return;
    }
    const name = $("#fullName").value.trim();
    feedback.textContent = `Thanks, ${name}! Your demo enquiry looks good. No data has been sent to a server.`;
    feedback.className = "form-feedback success";
    form.reset();
    fields.forEach(input => setError(input, ""));
  });

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }
  function safeUrl(value) {
    try {
      const url = new URL(value, window.location.href);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "#";
    } catch {
      return "#";
    }
  }
})();
