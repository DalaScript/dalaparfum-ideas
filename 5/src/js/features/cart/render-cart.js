import {
    products
} from "../../data/products.js";
import {
    qs,
    delegate
} from "../../core/dom.js";
import {
    pageHref
} from "../../core/paths.js";
import {
    getCart
} from "./cart-state.js";
import {
    updateQty,
    removeFromCart,
    cartCount
} from "./cart-actions.js";
import {
    renderHeader
} from "../../ui/header.js";
import {
    t,
    getLang
} from "../../core/i18n.js";

function findProduct(productId) {
    return products.find(p => p.id === productId);
}

function itemPrice(product, sizeMl) {
    const p = product?.pricesGel?.[Number(sizeMl)];
    return typeof p === "number" && p > 0 ? p : 0;
}

function cartTotal(cart) {
    return cart.reduce((sum, i) => {
        const product = findProduct(i.productId);
        return sum + itemPrice(product, i.sizeMl) * (i.qty || 0);
    }, 0);
}

export function renderCartView() {
    const mount = qs("#cartView");
    if (!mount) return;

    const cart = getCart();
    if (!cart.length) {
        mount.innerHTML = `
            <div class="cart__panel">
                <p class="cart__empty">${t("cart_empty")}</p>
                <div class="cart__actions" style="margin-top:16px">
                <a class="button button--primary" href="${pageHref("pages/shop/index.html")}">${t("cart_go_shop")}</a>
                </div>
            </div>
        `;
        return;
    }

    const itemsHtml = cart.map((i) => {
        const p = findProduct(i.productId);
        if (!p) return "";

        const lang = getLang();
        const title = p.name?.[lang] || p.name?.en || "Product";
        const img = p.images?.[0] || "../../assets/images/placeholders/product-placeholder.jpg";
        const unit = itemPrice(p, i.sizeMl);
        const line = unit * (i.qty || 0);

        return `
      <div class="cart-item" data-id="${p.id}" data-size="${i.sizeMl}">
        <img class="cart-item__img" src="${img}" alt="${title}" />
        <div>
          <h3 class="cart-item__title">${p.brand} — ${title}</h3>
          <p class="cart-item__meta">${i.sizeMl}ml • ${unit} ₾ ${t("cart_each")}</p>
        </div>

        <div class="cart-item__right">
          <div class="cart-item__qty">
            <button class="cart-item__qty-btn" type="button" data-action="dec" aria-label="Decrease">−</button>
            <input class="cart-item__qty-input" type="number" min="1" value="${i.qty}" data-action="qty" />
            <button class="cart-item__qty-btn" type="button" data-action="inc" aria-label="Increase">+</button>
          </div>

          <div class="cart-item__meta">${line} ₾</div>

          <button class="button" type="button" data-action="remove">${t("cart_remove")}</button>
        </div>
      </div>
    `;
    }).join("");

    const total = cartTotal(cart);

    mount.innerHTML = `
    <div class="cart__panel">
      <div class="cart__items">
        ${itemsHtml}
      </div>
    </div>

    <div class="cart__panel cart__summary">
      <div class="cart__total">${t("cart_total")}: ${total} ₾</div>
      <div class="cart__actions">
        <a class="button" href="${pageHref("pages/shop/index.html")}">${t("cart_continue")}</a>
        <a class="button button--primary" href="${pageHref("pages/checkout.html")}">${t("cart_checkout")}</a>
      </div>
    </div>
  `;

    // Events
    delegate(mount, "click", "[data-action]", (e, el) => {
        const action = el.getAttribute("data-action");
        const row = el.closest(".cart-item");
        if (!row) return;

        const productId = row.getAttribute("data-id");
        const sizeMl = Number(row.getAttribute("data-size"));
        const input = row.querySelector('input[data-action="qty"]');

        if (action === "remove") {
            removeFromCart({
                productId,
                sizeMl
            });
        }

        if (action === "inc") {
            const current = Number(input?.value || 1);
            updateQty({
                productId,
                sizeMl,
                qty: current + 1
            });
        }

        if (action === "dec") {
            const current = Number(input?.value || 1);
            updateQty({
                productId,
                sizeMl,
                qty: Math.max(1, current - 1)
            });
        }

        // re-render
        renderCartView();
        renderHeader();
    });

    delegate(mount, "change", 'input[data-action="qty"]', (e, el) => {
        const row = el.closest(".cart-item");
        if (!row) return;
        const productId = row.getAttribute("data-id");
        const sizeMl = Number(row.getAttribute("data-size"));
        updateQty({
            productId,
            sizeMl,
            qty: Number(el.value) || 1
        });
        renderCartView();
        renderHeader();
    });

    // Update header cart badge in case it wasn't updated
    renderHeader();
}
