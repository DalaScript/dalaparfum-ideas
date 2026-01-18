import {
    qs,
    delegate
} from "../../core/dom.js";
import {
    pageHref
} from "../../core/paths.js";
import {
    getCart,
    clearCart
} from "../cart/cart-state.js";
import {
    products
} from "../../data/products.js";
import {
    validateCheckoutForm
} from "./form.js";
import {
    buildWhatsAppMessage,
    whatsappLink
} from "./whatsapp.js";
import {
    canOpenWhatsApp,
    markWhatsAppOpened
} from "./limiter.js";
import {
    toast
} from "../../ui/toast.js";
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

function calcTotal(cart) {
    return cart.reduce((sum, i) => {
        const p = findProduct(i.productId);
        return sum + itemPrice(p, i.sizeMl) * (i.qty || 0);
    }, 0);
}

export function renderCheckoutView() {
    const mount = qs("#checkoutView");
    if (!mount) return;

    const cart = getCart();
    if (!cart.length) {
        mount.innerHTML = `
      <div class="checkout__panel">
        <p class="checkout__note">Your cart is empty.</p>
        <div class="checkout__actions" style="margin-top:16px">
          <a class="button button--primary" href="${pageHref("pages/shop/index.html")}">Go to shop</a>
        </div>
      </div>
    `;
        return;
    }

    const itemsHtml = cart.map((i) => {
        const p = findProduct(i.productId);
        const lang = getLang();
        const title = p ? (p.name?.[lang] || p.name?.en || "Product") : i.productId;
        const brand = p?.brand || "";
        const unit = itemPrice(p, i.sizeMl);
        const line = unit * (i.qty || 0);
        return `
      <div class="order-summary__item">
        <span>${brand} ${title} • ${i.sizeMl}ml x${i.qty}</span>
        <span>${line} ₾</span>
      </div>
    `;
    }).join("");

    const total = calcTotal(cart);

    mount.innerHTML = `
        <div class="checkout">
            <div class="checkout__panel">
                <form class="checkout__form" id="checkoutForm" novalidate>
                <div>
                    <label class="form__label" for="fullName">${t("checkout_fullname")}</label>
                    <input class="form__input" id="fullName" name="fullName" autocomplete="name" />
                    <div class="form__error" data-error="fullName" style="display:none"></div>
                </div>

                <div class="checkout__row">
                    <div>
                    <label class="form__label" for="phone">${t("checkout_phone")}</label>
                    <input class="form__input" id="phone" name="phone" autocomplete="tel" />
                    <div class="form__error" data-error="phone" style="display:none"></div>
                    </div>

                    <div>
                    <label class="form__label" for="city">${t("checkout_city")}</label>
                    <input class="form__input" id="city" name="city" autocomplete="address-level2" />
                    <div class="form__error" data-error="city" style="display:none"></div>
                    </div>
                </div>

                <div>
                    <label class="form__label" for="address">${t("checkout_address")}</label>
                    <input class="form__input" id="address" name="address" autocomplete="street-address" />
                    <div class="form__error" data-error="address" style="display:none"></div>
                </div>

                <div class="checkout__actions">
                    <button class="button button--primary" type="submit" id="sendWhatsAppBtn">
                    Send order via WhatsApp
                    </button>
                    <a class="button button--ghost" href="${pageHref("pages/cart.html")}">Back to cart</a>
                </div>

                <p class="checkout__note">
                    Payment method: bank transfer (TBC / BOG). Delivery across Georgia.
                </p>
                </form>
            </div>

            <div class="checkout__panel">
                <div class="order-summary">
                <h2 class="section-title" style="margin:0">Order summary</h2>
                ${itemsHtml}
                <div class="order-summary__total">
                    <span>Total</span>
                    <span>${total} ₾</span>
                </div>
                <p class="checkout__note">
                    WhatsApp button has a cooldown to prevent spam.
                </p>
                </div>
            </div>
        </div>
    `;

    // Form submit
    const form = qs("#checkoutForm");
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const customer = {
            fullName: qs("#fullName")?.value || "",
            phone: qs("#phone")?.value || "",
            city: qs("#city")?.value || "",
            address: qs("#address")?.value || ""
        };

        const {
            ok,
            errors
        } = validateCheckoutForm(customer);

        // reset errors
        mount.querySelectorAll("[data-error]").forEach(el => {
            el.style.display = "none";
            el.textContent = "";
        });

        if (!ok) {
            Object.entries(errors).forEach(([k, msg]) => {
                const el = mount.querySelector(`[data-error="${k}"]`);
                if (el) {
                    el.textContent = msg;
                    el.style.display = "block";
                }
            });
            toast("Fix the form", "Please fill required fields.");
            return;
        }

        // limiter
        const lim = canOpenWhatsApp();
        if (!lim.ok) {
            const sec = Math.ceil(lim.remainingMs / 1000);
            toast("Please wait", `You can send again in ${sec}s.`);
            return;
        }

        const {
            text
        } = buildWhatsAppMessage({
            cart: getCart(),
            customer
        });
        const link = whatsappLink(text);

        // mark usage first to prevent double-click
        markWhatsAppOpened();

        // Optional: clear cart after opening WhatsApp
        clearCart();
        renderHeader();

        window.open(link, "_blank", "noopener,noreferrer");
        toast("WhatsApp opened", "Your order message is ready to send.");
    });
}
