export function qs(selector, root = document) {
    return root.querySelector(selector);
}

export function qsa(selector, root = document) {
    return Array.from(root.querySelectorAll(selector));
}

export function on(el, eventName, handler, options) {
    if (!el) return;
    el.addEventListener(eventName, handler, options);
}
