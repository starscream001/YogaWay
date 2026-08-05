import { siteConfig } from "./site-config.js";

const setText = (selector, value) => {
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value;
  });
};

const setHref = (selector, value) => {
  document.querySelectorAll(selector).forEach((element) => {
    element.setAttribute("href", value);
  });
};

setText("[data-site-name]", siteConfig.name);
setText("[data-site-city]", siteConfig.city);
setText("[data-site-phone]", siteConfig.phoneDisplay);
setText("[data-site-address]", siteConfig.address);
setText("[data-current-year]", new Date().getFullYear());
setHref("[data-phone-link]", `tel:${siteConfig.phoneHref}`);
setHref("[data-whatsapp-link]", `https://wa.me/${siteConfig.whatsapp}`);
setHref("[data-schedule-link]", siteConfig.scheduleUrl);
setHref("[data-map-link]", siteConfig.mapUrl);
setHref("[data-vk-link]", siteConfig.social.vk);
setHref("[data-telegram-link]", siteConfig.social.telegram);
setHref("[data-instagram-link]", siteConfig.social.instagram);

const page = document.body.dataset.page;
document.querySelectorAll("[data-nav]").forEach((link) => {
  const isCurrent = link.dataset.nav === page;
  link.classList.toggle("is-current", isCurrent);
  if (isCurrent) link.setAttribute("aria-current", "page");
});

const menuButton = document.querySelector("[data-menu-button]");
const menu = document.querySelector("[data-menu]");

if (menuButton && menu) {
  const closeMenu = () => {
    menu.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  };

  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menu.classList.toggle("is-open", !open);
    menuButton.setAttribute("aria-expanded", String(!open));
    document.body.classList.toggle("menu-open", !open);
  });

  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

const scheduleButtons = document.querySelectorAll("[data-schedule-filter]");
const scheduleItems = document.querySelectorAll("[data-schedule-day]");

scheduleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const day = button.dataset.scheduleFilter;
    scheduleButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    scheduleItems.forEach((item) => {
      item.hidden = day !== "all" && item.dataset.scheduleDay !== day;
    });
  });
});

const contactForm = document.querySelector("[data-contact-form]");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const message = String(data.get("message") || "").trim();
    const consent = data.get("consent");
    const status = contactForm.querySelector("[data-form-status]");

    if (!name || !contact || !message || !consent) {
      status.textContent = "Заполните все поля и подтвердите согласие на обработку данных.";
      status.classList.add("is-error");
      return;
    }

    const text = [
      `Здравствуйте! Меня зовут ${name}.`,
      `Контакт для связи: ${contact}.`,
      `Вопрос: ${message}`
    ].join("\n");

    status.textContent = "Открываем WhatsApp — проверьте сообщение перед отправкой.";
    status.classList.remove("is-error");
    window.open(`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  });
}

const revealItems = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("reveal-ready");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
}
