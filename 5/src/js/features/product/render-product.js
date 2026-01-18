import {
    getLang
} from "../../core/i18n.js";
import {
    priceForSize,
    getDefaultSize
} from "./size-selector.js";

function escapeHtml(str) {
    return String(str ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

export function renderProductView(mountEl, product) {
    const lang = getLang();
    const title = product.name?.[lang] || product.name?.en || "Product";
    const desc = product.description?.[lang] || product.description?.en || "";
    const img = product.images?.[0] || "../../assets/images/placeholders/product-placeholder.jpg";
    const defaultSize = getDefaultSize(product);
    const defaultPrice = priceForSize(product, defaultSize);

    const sizeButtons = (product.sizesMl || []).sort((a, b) => a - b).map((s) => {
        const price = priceForSize(product, s);
        const disabled = price ? "" : "disabled";
        const label = price ? `${s}ml — ${price} ₾` : `${s}ml — N/A`;
        return `
      <button
        class="product__size-btn ${s === defaultSize ? "product__size-btn--active" : ""}"
        type="button"
        data-size="${s}"
        ${disabled}
        aria-label="${escapeHtml(label)}"
      >
        ${s}ml
      </button>
    `;
    }).join("");

    mountEl.innerHTML = `
        <div class="product">
            <div class="product__media">
                <img class="product__img" src="${img}" alt="${escapeHtml(title)}" />
            </div>

            <div class="product__content">
                <div>
                <div class="product__brand">${escapeHtml(product.brand)}</div>
                <h1 class="product__title">${escapeHtml(title)}</h1>
                </div>

                ${desc ? `<p class="product__desc">${escapeHtml(desc)}</p>` : ""}

                <div class="product__sizes">
                <div class="form__label">Size</div>
                <div class="product__size-row" id="sizeRow">
                    ${sizeButtons}
                </div>
                <p class="product__note">Select a size to see price.</p>
                </div>

                <div class="product__price" id="productPrice">
                ${defaultPrice ? `${defaultPrice} ₾` : ""}
                </div>

                <div class="product__actions">
                <button class="button button--primary" type="button" id="addToCartBtn" ${defaultPrice ? "" : "disabled"}>
                    Add to cart
                </button>
                <a class="button button--ghost" href="../cart.html">Go to cart</a>
                </div>

                <p class="product__note">
                Decants are 3ml / 5ml / 10ml. Bank transfer (TBC/BOG) after confirmation.
                </p>
            </div>
        </div>
    `;
}
