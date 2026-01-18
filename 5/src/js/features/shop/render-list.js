import {
  pageHref
} from "../../core/paths.js";
import {
  getLang
} from "../../core/i18n.js";

function minAvailablePrice(pricesGel = {}) {
  const values = Object.values(pricesGel).filter(v => typeof v === "number" && v > 0);
  if (!values.length) return null;
  return Math.min(...values);
}

export function renderProductGrid(mountEl, products) {
  const lang = getLang();

  if (!products.length) {
    mountEl.innerHTML = `
      <div class="badge">No products found</div>
    `;
    return;
  }

  mountEl.innerHTML = products.map((p) => {
    const title = p.name?.[lang] || p.name?.en || "Product";
    const desc = p.description?.[lang] || p.description?.en || "";
    const img = p.images?.[0] || "../../assets/images/placeholders/product-placeholder.jpg";
    const sizes = (p.sizesMl || []).map(s => `<span class="badge">${s}ml</span>`).join("");
    const minPrice = minAvailablePrice(p.pricesGel);
    const priceText = minPrice ? `from ${minPrice} ₾` : "";

    return `
          <article class="product-card">
            <a href="${pageHref(`pages/shop/product.html?id=${encodeURIComponent(p.id)}`)}" aria-label="${title}">
              <div class="product-card__media">
                <img class="product-card__img"
                  src="${img}"
                  alt="${title}"
                  loading="lazy"
                  onerror="this.src='${pageHref("assets/images/placeholders/product-placeholder.jpg")}'" 
                />
              </div>
            </a>

            <div class="product-card__body">
              <div class="product-card__top">
                <div>
                  <div class="product-card__brand">${p.brand}</div>
                  <h3 class="product-card__title">${title}</h3>
                </div>
                <div class="product-card__price">${priceText}</div>
              </div>

              ${desc ? `<p class="product-card__desc">${desc}</p>` : ""}

              <div class="product-card__meta">
                <div class="product-card__sizes">${sizes}</div>
                <a class="product-card__link" href="${pageHref(`pages/shop/product.html?id=${encodeURIComponent(p.id)}`)}">
                  View
                </a>
              </div>
            </div>
          </article>
        `;
  }).join("");
}
