import {
    STORAGE
} from "./i18n.js";

export function readCart() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE.cart)) || [];
    } catch {
        return [];
    }
}

export function writeCart(items) {
    localStorage.setItem(STORAGE.cart, JSON.stringify(items));
}

export function cartCount() {
    return readCart().reduce((sum, it) => sum + (it.qty || 0), 0);
}

export function addToCart({
    productId,
    sizeMl,
    qty
}) {
    const items = readCart();
    const key = `${productId}__${sizeMl}`;
    const existing = items.find(x => x.key === key);
    if (existing) existing.qty += qty;
    else items.push({
        key,
        productId,
        sizeMl,
        qty
    });
    writeCart(items);
    return items;
}

export function updateQty(key, qty) {
    const items = readCart().map(it => it.key === key ? {
        ...it,
        qty
    } : it).filter(it => it.qty > 0);
    writeCart(items);
    return items;
}

export function clearCart() {
    writeCart([]);
}
