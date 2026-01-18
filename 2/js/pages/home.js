import {
    PRODUCTS,
    minPrice
} from "../data/products.js";
import {
    qs
} from "../core/dom.js";
import {
    t
} from "../data/i18n.js";

export function initHomePage() {
    const grid = qs(".grid--products");
    if (!grid) return;

    const lang = document.documentElement.lang || "ka";
    const featured = PRODUCTS.slice(0, 6);

    grid.innerHTML = featured.map((p) => {
        const genderText = t(lang, `product.gender.${p.gender}`, p.gender);
        const from = minPrice(p);
        const fromText = from ? `From ${from} GEL` : "—";

        return `
      <article class="card product-card">
        <a class="product-card__link" href="product.html?id=${p.id}" aria-label="${escapeHtml(p.name)}">
          <div class="product-card__media" aria-hidden="true"></div>
          <div class="card__inner">
            <h3 class="product-card__title">${escapeHtml(p.name)}</h3>
            <p class="product-card__meta">${escapeHtml(genderText)} • ${escapeHtml(fromText)}</p>
            <span class="btn btn--primary btn--block" data-i18n="cta.viewDetails">${t(lang, "cta.viewDetails", "View details")}</span>
          </div>
        </a>
      </article>
    `;
    }).join("");
}

function escapeHtml(str) {
    return String(str)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}
