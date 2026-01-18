import {
    qs,
    delegate
} from "../../core/dom.js";
import {
    products
} from "../../data/products.js";
import {
    renderProductView
} from "./render-product.js";
import {
    priceForSize
} from "./size-selector.js";
import {
    addToCart
} from "../cart/cart-actions.js";
import {
    renderHeader
} from "../../ui/header.js"; // update cart badge
import {
    toast
} from "../../ui/toast.js";
import {
    applyImageFallback
} from "../../core/images.js";

function getParam(name) {
    const url = new URL(window.location.href);
    return url.searchParams.get(name);
}

export function initProduct() {
    const mount = qs("#productView");
    if (!mount) return;

    const id = getParam("id");
    const product = products.find(p => p.id === id);

    if (!product) {
        mount.innerHTML = `
            <div class="product-empty">
                <h1>Product not found</h1>
                <p class="section-text">Please return to the shop page.</p>
                <a class="button" href="./index.html">Back to Shop</a>
            </div>
        `;
        return;
    }

    renderProductView(mount, product);
    applyImageFallback(mount);

    const priceEl = qs("#productPrice");
    const addBtn = qs("#addToCartBtn");
    let selectedSize = Number(qs(".product__size-btn--active")?.dataset?.size || 0);

    function syncPrice() {
        const price = priceForSize(product, selectedSize);
        if (priceEl) priceEl.textContent = price ? `${price} ₾` : "";
        if (addBtn) addBtn.disabled = !price;
    }

    delegate(mount, "click", ".product__size-btn", (e, btn) => {
        const next = Number(btn.dataset.size);
        if (!next) return;

        mount.querySelectorAll(".product__size-btn").forEach(b => b.classList.remove("product__size-btn--active"));
        btn.classList.add("product__size-btn--active");

        selectedSize = next;
        syncPrice();
    });

    if (addBtn) {
        addBtn.addEventListener("click", () => {
            const price = priceForSize(product, selectedSize);
            if (!price) return;

            addToCart({
                productId: product.id,
                sizeMl: selectedSize,
                qty: 1
            });
            renderHeader(); // refresh cart count badge
            toast("Added to cart", `${product.brand} — ${selectedSize}ml`);
        });
    }

    syncPrice();
}
