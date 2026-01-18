import {
    CONFIG
} from "../../core/config.js";
import {
    products
} from "../../data/products.js";
import {
    getLang
} from "../../core/i18n.js";

const LABELS = {
    en: {
        order: "DalaParfum Order",
        name: "Name",
        phone: "Phone",
        city: "City",
        address: "Address",
        items: "Items",
        total: "Total"
    },
    ka: {
        order: "DalaParfum შეკვეთა",
        name: "სახელი",
        phone: "ტელეფონი",
        city: "ქალაქი",
        address: "მისამართი",
        items: "პროდუქტები",
        total: "ჯამი"
    }
};

function t(key) {
    const lang = getLang();
    return LABELS[lang]?.[key] ?? key;
}

function findProduct(productId) {
    return products.find(p => p.id === productId);
}

function itemPrice(product, sizeMl) {
    const p = product?.pricesGel?.[Number(sizeMl)];
    return typeof p === "number" && p > 0 ? p : 0;
}

export function buildWhatsAppMessage({
    cart,
    customer
}) {
    const lines = [];

    lines.push(`${t('order')}`);
    lines.push(`--------------------`);
    lines.push(`${t('name')}: ${customer.fullName}`);
    lines.push(`${t('phone')}: ${customer.phone}`);
    lines.push(`${t('city')}: ${customer.city}`);
    lines.push(`${t('address')}: ${customer.address}`);
    lines.push(`--------------------`);
    lines.push(`${t('items')}:`);

    let total = 0;

    cart.forEach((i, idx) => {
        const p = findProduct(i.productId);
        const lang = getLang();
        const title = p ? (p.name?.[lang] || p.name?.en || "Product") : i.productId;
        const brand = p?.brand || "";
        const unit = itemPrice(p, i.sizeMl);
        const line = unit * (i.qty || 0);
        total += line;

        lines.push(`${idx + 1}) ${brand} ${title} — ${i.sizeMl}ml x${i.qty} = ${line} GEL`);
    });

    lines.push(`--------------------`);
    lines.push(`${t('total')}: ${total} GEL`);
    lines.push(`Payment: Bank transfer (TBC / BOG)`);
    lines.push(`Note: Please confirm availability.`);

    return {
        text: lines.join("\n"),
        total
    };
}

export function whatsappLink(messageText) {
    // wa.me expects digits only
    const digits = CONFIG.whatsappNumberE164.replace(/[^\d]/g, "");
    const encoded = encodeURIComponent(messageText);
    return `https://wa.me/${digits}?text=${encoded}`;
}
