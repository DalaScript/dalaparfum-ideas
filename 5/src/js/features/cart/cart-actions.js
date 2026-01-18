// { productId: string, sizeMl: number, qty: number }
import {
    getCart,
    setCart
} from "./cart-state.js";

export function addToCart({
    productId,
    sizeMl,
    qty = 1
}) {
    const cart = getCart();
    const idx = cart.findIndex(i => i.productId === productId && Number(i.sizeMl) === Number(sizeMl));

    if (idx >= 0) {
        cart[idx].qty += qty;
    } else {
        cart.push({
            productId,
            sizeMl: Number(sizeMl),
            qty
        });
    }

    setCart(cart);
    return cart;
}

export function removeFromCart({
    productId,
    sizeMl
}) {
    const cart = getCart().filter(i => !(i.productId === productId && Number(i.sizeMl) === Number(sizeMl)));
    setCart(cart);
    return cart;
}

export function updateQty({
    productId,
    sizeMl,
    qty
}) {
    const cart = getCart();
    const idx = cart.findIndex(i => i.productId === productId && Number(i.sizeMl) === Number(sizeMl));
    if (idx >= 0) {
        cart[idx].qty = Math.max(1, Number(qty) || 1);
    }
    setCart(cart);
    return cart;
}

export function cartCount(cart) {
    return cart.reduce((sum, i) => sum + (i.qty || 0), 0);
}
