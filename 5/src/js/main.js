import {
    applyI18n
} from "./core/i18n.js";
import {
    renderHeader
} from "./ui/header.js";
import {
    renderFooter
} from "./ui/footer.js";
import {
    renderBreadcrumbs
} from "./ui/breadcrumbs.js";
import {
    setTheme,
    getTheme
} from "./ui/theme.js";

import {
    initShop
} from "./features/shop/init-shop.js";
import {
    initProduct
} from "./features/product/init-product.js";
import {
    initCart
} from "./features/cart/init-cart.js";
import {
    initCheckout
} from "./features/checkout/init-checkout.js";

function initBase() {
    setTheme(getTheme());
    applyI18n();
    renderHeader();
    renderFooter();
    renderBreadcrumbs();
}

function initPage() {
    const page = document.body.getAttribute("data-page");

    if (page === "shop") initShop();
    if (page === "product") initProduct();
    if (page === "cart") initCart();
    if (page === "checkout") initCheckout();
}

initBase();
initPage();
