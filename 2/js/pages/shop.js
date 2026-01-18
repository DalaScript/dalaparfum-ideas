import {
    PRODUCTS,
    minPrice
} from "../data/products.js";
import {
    qs,
    qsa,
    on
} from "../core/dom.js";
import {
    t
} from "../data/i18n.js";

export function initShopPage() {
    const grid = qs(".grid--products");
    if (!grid) return;

    const filterButtons = qsa(".shop-controls__filter");
    const searchInput = qs("#shop-search");

    let activeFilter = "all";
    let query = "";

    render();

    filterButtons.forEach((btn) => {
        on(btn, "click", () => {
            activeFilter = btn.dataset.filter || "all";
            filterButtons.forEach((b) => b.classList.toggle("shop-controls__filter--active", b === btn));
            render();
        });
    });

    on(searchInput, "input", (e) => {
        query = e.target.value || "";
        render();
    });

    function render() {
        const lang = document.documentElement.lang || "ka";
        const q = query.trim().toLowerCase();

        const items = PRODUCTS.filter((p) => {
            const matchesFilter = activeFilter === "all" ? true : p.gender === activeFilter;
            const hay = `${p.brand || ""} ${p.name || ""} ${p.fullName || ""}`.toLowerCase();
            const matchesQuery = q ? hay.includes(q) : true;

            return matchesFilter && matchesQuery;
        });

        grid.innerHTML = items.map((p) => productCardHTML(p, lang)).join("");
    }
}

function productCardHTML(product, lang) {
    const genderText = t(lang, `product.gender.${product.gender}`, product.gender);
    const from = minPrice(product);
    const fromLabel = t(lang, "common.from", "From");
    const fromText = from ? `${fromLabel} ${from.toFixed(2)} GEL` : "—";

    const cover = product.images?.cover || "";

    return `
    <article class="card product-card">
      <a class="product-card__link" href="product.html?id=${product.id}" aria-label="${escapeHtml(product.fullName || product.name)}">
        <div class="product-card__media" aria-hidden="true">
          ${cover ? `<img class="product-card__img" src="${cover}" alt="" loading="lazy" />` : ``}
        </div>
        <div class="card__inner">
          <h3 class="product-card__title">${escapeHtml(product.fullName || product.name)}</h3>
          <p class="product-card__meta">${escapeHtml(genderText)} • ${escapeHtml(fromText)}</p>
          <span class="btn btn--primary btn--block" data-i18n="cta.viewDetails">${t(lang, "cta.viewDetails", "View details")}</span>
        </div>
      </a>
    </article>
  `;
}

function escapeHtml(str) {
    return String(str)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}
