import {
    qs
} from "../core/dom.js";
import {
    t,
    getLang
} from "../core/i18n.js";
import {
    products
} from "../data/products.js";
import {
    pageHref
} from "../core/paths.js";

function getParam(name) {
    const url = new URL(window.location.href);
    return url.searchParams.get(name);
}

export function renderBreadcrumbs() {
    const mount = qs("#breadcrumbs");
    if (!mount) return;

    const page = document.body.getAttribute("data-page");
    const items = [{
        label: "Home",
        href: pageHref("pages/index.html")
    }];

    if (page === "shop") items.push({
        label: t("nav_shop"),
        href: pageHref("pages/shop/index.html")
    });

    if (page === "product") {
        items.push({
            label: t("nav_shop"),
            href: pageHref("pages/shop/index.html")
        });
        const id = getParam("id");
        const p = products.find(x => x.id === id);
        const lang = getLang();
        items.push({
            label: p ? (p.name?.[lang] || p.name?.en || "Product") : "Product"
        });
    }

    if (page === "cart") items.push({
        label: t("nav_cart")
    });

    if (page === "checkout") items.push({
        label: t("checkout_title")
    });

    // Static pages: derive from title tag (simple + consistent)
    if (page === "static") {
        const title = document.querySelector("h1")?.textContent || document.title;
        items.push({
            label: title
        });
    }

    mount.innerHTML = items.map((it, idx) => {
        const isLast = idx === items.length - 1;
        if (isLast) {
            return `<span class="breadcrumbs__item"><span class="breadcrumbs__current">${it.label}</span></span>`;
        }
        return `
      <span class="breadcrumbs__item">
        <a class="breadcrumbs__link" href="${it.href}">${it.label}</a>
        <span class="breadcrumbs__sep">/</span>
      </span>
    `;
    }).join("");
}
