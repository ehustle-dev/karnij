import "./styles.css";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const header = document.querySelector("[data-header]");
const hero = document.querySelector(".hero, .miss");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("[data-nav]");
const lightStart = document.body.dataset.header === "light";

function setSolid() {
  if (!header) return;
  if (lightStart) {
    header.classList.add("is-solid");
    return;
  }
  const limit = hero ? Math.max(hero.offsetHeight - header.offsetHeight, 8) : 8;
  header.classList.toggle("is-solid", window.scrollY > limit);
}

setSolid();
window.addEventListener("scroll", setSolid, { passive: true });
window.addEventListener("resize", setSolid);

function setMenu(open) {
  if (!toggle || !nav || !header) return;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
  nav.classList.toggle("is-open", open);
  header.classList.toggle("is-open", open);
  document.body.classList.toggle("nav-lock", open);
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
}

if (!reduce && "IntersectionObserver" in window) {
  document.querySelectorAll("[data-sleeve]").forEach((el) => {
    el.classList.add("sleeve--animate");
  });
  const sleeveObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          sleeveObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );
  document.querySelectorAll("[data-sleeve]").forEach((el) => sleeveObserver.observe(el));

  document.querySelectorAll("[data-steps]").forEach((el) => el.classList.add("will-draw"));
  const stepObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          stepObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  document.querySelectorAll("[data-steps]").forEach((el) => stepObserver.observe(el));
}

function fieldError(input, message) {
  const slot = input.parentElement.querySelector(".field-error");
  if (message) {
    input.setAttribute("aria-invalid", "true");
    if (slot) slot.textContent = message;
  } else {
    input.removeAttribute("aria-invalid");
    if (slot) slot.textContent = "";
  }
}

function phoneMessage(value) {
  const trimmed = value.trim();
  if (!trimmed) return "Add a phone number for the call back.";
  const digits = trimmed.replace(/\D/g, "");
  const cleaned = trimmed.replace(/[\s()-]/g, "");
  if (digits.length < 8 || !/^\+?\d+$/.test(cleaned)) {
    return "That number looks short. Check it and try again.";
  }
  return "";
}

function emailMessage(value) {
  const trimmed = value.trim();
  if (!trimmed) return "Add your email.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return "That email doesn't look right.";
  return "";
}

function validateSideA(form) {
  let ok = true;
  const type = form.elements.event_type;
  const date = form.elements.event_date;
  const venue = form.elements.venue;
  const guests = form.elements.guests;
  const hours = form.elements.hours;

  if (!type.value) {
    fieldError(type, "Pick the kind of night.");
    ok = false;
  } else fieldError(type, "");

  if (!date.value) {
    fieldError(date, "Add a date, even a rough one.");
    ok = false;
  } else fieldError(date, "");

  if (!venue.value.trim()) {
    fieldError(venue, "Add the venue or the suburb.");
    ok = false;
  } else fieldError(venue, "");

  if (guests.validity && guests.validity.badInput) {
    fieldError(guests, "Use a number, like 80.");
    ok = false;
  } else if (guests.value && Number(guests.value) <= 0) {
    fieldError(guests, "Use a number, like 80.");
    ok = false;
  } else fieldError(guests, "");

  if (hours.validity && hours.validity.badInput) {
    fieldError(hours, "Use a number, like 4.");
    ok = false;
  } else if (hours.value && Number(hours.value) <= 0) {
    fieldError(hours, "Use a number, like 4.");
    ok = false;
  } else fieldError(hours, "");

  return ok;
}

function validateSideB(form) {
  let ok = true;
  const name = form.elements.name;
  const phone = form.elements.phone;
  const email = form.elements.email;

  if (!name.value.trim()) {
    fieldError(name, "Add your name.");
    ok = false;
  } else fieldError(name, "");

  const phoneMsg = phoneMessage(phone.value);
  fieldError(phone, phoneMsg);
  if (phoneMsg) ok = false;

  const emailMsg = emailMessage(email.value);
  fieldError(email, emailMsg);
  if (emailMsg) ok = false;

  return ok;
}

document.querySelectorAll("[data-quote-form]").forEach((wrap) => {
  const form = wrap.querySelector("form");
  const flip = wrap.querySelector(".flip");
  const flipBtn = wrap.querySelector("[data-flip]");
  const backBtn = wrap.querySelector("[data-back]");
  const alert = wrap.querySelector("[data-alert]");
  const both = wrap.classList.contains("quote-form--both");

  if (flipBtn && flip) {
    flipBtn.addEventListener("click", () => {
      const ok = validateSideA(form);
      if (alert) alert.hidden = ok;
      if (!ok) return;
      flip.classList.add("is-flipped");
      const name = form.elements.name;
      if (name) name.focus();
    });
  }

  if (backBtn && flip) {
    backBtn.addEventListener("click", () => {
      flip.classList.remove("is-flipped");
      const type = form.elements.event_type;
      if (type) type.focus();
    });
  }

  form.addEventListener("submit", (event) => {
    const sideAOk = validateSideA(form);
    const sideBOk = validateSideB(form);
    if (alert) alert.hidden = sideAOk;
    if (!sideAOk && flip && !both) flip.classList.remove("is-flipped");
    if (!sideAOk || !sideBOk) {
      event.preventDefault();
      const first = form.querySelector("[aria-invalid='true']");
      if (first) first.focus();
      return;
    }
    if (!form.getAttribute("action")) event.preventDefault();
  });
});
