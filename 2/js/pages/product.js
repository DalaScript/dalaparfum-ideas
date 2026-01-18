import {
    findProductById
} from "../data/products.js";
import {
    getQueryParam
} from "../core/query.js";
import {
    qs,
    on
} from "../core/dom.js";
import {
    t
} from "../data/i18n.js";
import {
    buildOrderLinks,
    copyToClipboard
} from "../features/order-links.js";

export function initProductPage() {
    const lang = document.documentElement.lang || "ka";

    const id = getQueryParam("id");
    const product = id ? findProductById(id) : null;

    const notFoundEl = qs("#not-found");
    const productSection = qs(".product");

    if (!product) {
        if (notFoundEl) notFoundEl.hidden = false;
        if (productSection) productSection.style.display = "none";
        // optionally hide related sections too:
        const sections = qs(".product-sections");
        if (sections) sections.style.display = "none";
        return;
    }

    const titleEl = qs("#product-title");
    const metaEl = qs("#product-meta");
    const breadcrumbEl = qs("#product-breadcrumb");
    const priceEl = qs("#product-price");
    const sizeEl = qs("#size");

    const whatsappLink = qs("#order-whatsapp");
    const orderCardInner = qs(".product__order .card__inner");

    if (!product) {
        // Basic not-found behavior
        if (titleEl) titleEl.textContent = "Product not found";
        if (breadcrumbEl) breadcrumbEl.textContent = "Not found";
        if (metaEl) metaEl.textContent = "";
        if (priceEl) priceEl.textContent = "—";
        if (whatsappLink) whatsappLink.setAttribute("href", "#");
        return;
    }

    const imgEl = qs("#product-image");
    const descEl = qs("#product-desc");

    if (titleEl) titleEl.textContent = product.fullName || product.name;
    if (breadcrumbEl) breadcrumbEl.textContent = product.fullName || product.name;

    const genderText = t(lang, `product.gender.${product.gender}`, product.gender);
    if (metaEl) metaEl.textContent = genderText;

    if (descEl) {
        const copy = product.copy?. [lang] || product.copy?.ka || "";
        descEl.textContent = copy;
    }

    if (imgEl) {
        const cover = product.images?.cover || "";
        if (cover) {
            imgEl.src = cover;
            imgEl.alt = product.fullName || product.name;
        } else {
            imgEl.alt = "";
        }
    }

    // default size: 5ml if exists else first available
    if (sizeEl) {
        const preferred = product.sizesMl?.includes(5) ? 5 : (product.sizesMl?. [0] || 3);
        sizeEl.value = String(preferred);
    }

    updatePriceAndLinks();

    on(sizeEl, "change", () => {
        updatePriceAndLinks();
    });

    // Add "Copy message" button under order buttons (desktop-friendly)
    if (orderCardInner) {
        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn btn--ghost btn--block";
        copyBtn.textContent = t(lang, "cta.copyMessage", "Copy message");
        copyBtn.id = "order-copy";

        // Insert after existing buttons
        const actions = qs(".product__order-actions");
        if (actions) actions.appendChild(copyBtn);

        on(copyBtn, "click", async () => {
            const sizeMl = Number(sizeEl?.value || 3);
            const {
                message
            } = buildOrderLinks({
                lang: document.documentElement.lang || "ka",
                productName: product.name,
                sizeMl
            });
            const ok = await copyToClipboard(message);
            copyBtn.textContent = ok ? t(document.documentElement.lang || "ka", "cta.copied", "Copied") : t(lang, "cta.copyMessage", "Copy message");

            window.setTimeout(() => {
                copyBtn.textContent = t(document.documentElement.lang || "ka", "cta.copyMessage", "Copy message");
            }, 1200);
        });
    }

    function updatePriceAndLinks() {
        const sizeMl = Number(sizeEl?.value || 3);
        const price = product.pricesGEL[sizeMl];

        if (priceEl) priceEl.textContent = typeof price === "number" ? `${price.toFixed(2)} GEL` : "— GEL";

        const links = buildOrderLinks({
            lang: document.documentElement.lang || "ka",
            productName: product.name,
            sizeMl,
        });

        if (whatsappLink) whatsappLink.setAttribute("href", links.whatsappUrl);
        // IG/FB links are already hardcoded in HTML; optional to set here too.
    }
}
