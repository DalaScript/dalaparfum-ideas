import {
    qs
} from "../core/dom.js";
import {
    t
} from "../core/i18n.js";
import {
    pageHref
} from "../core/paths.js";

export function renderFooter() {
    const mount = qs("#siteFooter");
    if (!mount) return;

    mount.innerHTML = `
    <div class="container">
      <div class="footer__grid">
        <div>
          <h3 class="footer__title">${t("footer_about")}</h3>
          <p class="footer__text">${t("footer_about_text")}</p>
        </div>

        <div>
          <h3 class="footer__title">${t("footer_pages")}</h3>
          <div class="footer__links">
            <a class="footer__link" href="${pageHref("pages/shop/index.html")}">${t("nav_shop")}</a>
            <a class="footer__link" href="${pageHref("pages/how-it-works.html")}">${t("nav_how")}</a>
            <a class="footer__link" href="${pageHref("pages/delivery-payment.html")}">${t("nav_delivery")}</a>
            <a class="footer__link" href="${pageHref("pages/authenticity-process.html")}">${t("nav_auth")}</a>
            <a class="footer__link" href="${pageHref("pages/faq.html")}">${t("nav_faq")}</a>
          </div>
        </div>

        <div>
          <h3 class="footer__title">${t("footer_social")}</h3>
          <div class="footer__links">
            <a class="footer__link" href="https://www.instagram.com/dalaparfum" target="_blank" rel="noreferrer">Instagram</a>
            <a class="footer__link" href="https://www.tiktok.com/@dalaparfum" target="_blank" rel="noreferrer">TikTok</a>
            <a class="footer__link" href="https://www.facebook.com/photo/?fbid=122104333352844341&set=a.122104333454844341" target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>
      </div>
    </div>
  `;
}
