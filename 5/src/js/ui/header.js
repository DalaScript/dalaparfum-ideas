import {
  qs,
  on
} from "../core/dom.js";
import {
  t
} from "../core/i18n.js";
import {
  toggleTheme,
  setTheme,
  getTheme
} from "./theme.js";
import {
  toggleLang
} from "./language.js";
import {
  read,
  STORAGE_KEYS
} from "../core/storage.js";
import {
  pageHref
} from "../core/paths.js";
import {
  ICONS
} from "../../assets/icons/icons.js";



export function renderHeader() {
  const currentTheme = getTheme();
  const themeIcon = currentTheme === "dark" ? ICONS.sun : ICONS.moon;

  const mount = qs("#siteHeader");
  if (!mount) return;

  const cart = read(STORAGE_KEYS.cart, []);
  const count = cart.reduce((sum, item) => sum + (item.qty || 0), 0);

  mount.innerHTML = `
    <div class="container">
      <div class="header__inner">
        <div class="header__left">
          <a class="header__logo" href="${pageHref("../index.html")}" aria-label="DalaParfum Home">
            <img class="header__logo-img" src="${pageHref("assets/images/logo.svg")}" alt="DalaParfum" />
            <span class="header__logo-text">${t("footer_about")}</span>
          </a>

          <nav class="header__nav" aria-label="Primary">
            <a class="header__nav-link" href="${pageHref("pages/shop/index.html")}">${t("nav_shop")}</a>
            <a class="header__nav-link" href="${pageHref("pages/how-it-works.html")}">${t("nav_how")}</a>
            <a class="header__nav-link" href="${pageHref("pages/delivery-payment.html")}">${t("nav_delivery")}</a>
            <a class="header__nav-link" href="${pageHref("pages/authenticity-process.html")}">${t("nav_auth")}</a>
            <a class="header__nav-link" href="${pageHref("pages/faq.html")}">${t("nav_faq")}</a>
          </nav>
        </div>

        <div class="header__right">
          <button class="header__icon-btn header__burger" type="button" id="menuToggle" aria-label="Menu">≡</button>
          <button class="header__icon-btn" type="button" id="langToggle" aria-label="Toggle language">KA/EN</button>
          <button class="header__icon-btn" type="button" id="themeToggle" aria-label="Toggle theme">${themeIcon}</button>
            <a class="header__icon-btn" href="${pageHref("pages/cart.html")}" aria-label="Cart" style="position:relative">
              ${ICONS.cart}
              <span class="header__cart-badge" id="cartCount" style="${count ? "" : "display:none"}">${count}</span>
            </a>
        </div>

        <div class="header__panel" id="mobilePanel">
          <div class="container">
            <div class="header__panel-inner" aria-label="Mobile navigation">
              <a class="header__panel-link" href="${pageHref("pages/shop/index.html")}">${t("nav_shop")}</a>
              <a class="header__panel-link" href="${pageHref("pages/how-it-works.html")}">${t("nav_how")}</a>
              <a class="header__panel-link" href="${pageHref("pages/delivery-payment.html")}">${t("nav_delivery")}</a>
              <a class="header__panel-link" href="${pageHref("pages/authenticity-process.html")}">${t("nav_auth")}</a>
              <a class="header__panel-link" href="${pageHref("pages/faq.html")}">${t("nav_faq")}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  setTheme(getTheme());

  const themeBtn = qs("#themeToggle");
  const langBtn = qs("#langToggle");
  if (themeBtn) on(themeBtn, "click", toggleTheme);
  if (langBtn) on(langBtn, "click", () => {
    toggleLang();
    // simplest reliable method: reload so dynamic content re-renders in new language
    window.location.reload();
  });
  const menuBtn = qs("#menuToggle");
  const panel = qs("#mobilePanel");

  if (menuBtn && panel) {
    on(menuBtn, "click", () => {
      panel.classList.toggle("header__panel--open");
    });
  }
}
