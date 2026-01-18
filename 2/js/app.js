import {
    initThemeToggle
} from "./features/theme-toggle.js";
import {
    initLangToggle,
    setLanguage
} from "./features/lang-toggle.js";

import {
    initHomePage
} from "./pages/home.js";
import {
    initShopPage
} from "./pages/shop.js";
import {
    initProductPage
} from "./pages/product.js";
import {
    initAboutPage
} from "./pages/about.js";
import {
    initContactPage
} from "./pages/contact.js";

function getPageName() {
    const page = document.body?.dataset?.page;
    return page || "";
}

function initPage(page) {
    switch (page) {
        case "home":
            initHomePage();
            break;
        case "shop":
            initShopPage();
            break;
        case "product":
            initProductPage();
            break;
        case "about":
            initAboutPage();
            break;
        case "contact":
            initContactPage();
            break;
        default:
            break;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initLangToggle();

    // Ensure initial language translations apply after toggles initialize
    setLanguage(document.documentElement.lang || "ka");

    initPage(getPageName());
});
