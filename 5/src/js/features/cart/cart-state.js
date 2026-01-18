import {
    STORAGE_KEYS,
    read,
    write
} from "../../core/storage.js";

export function getCart() {
    return read(STORAGE_KEYS.cart, []);
}

export function setCart(cart) {
    write(STORAGE_KEYS.cart, cart);
}

export function clearCart() {
    write(STORAGE_KEYS.cart, []);
}
