import {
    qs
} from "../core/dom.js";

function ensureToast() {
    let el = qs("#toast");
    if (el) return el;

    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    el.innerHTML = `
    <h4 class="toast__title" id="toastTitle"></h4>
    <p class="toast__text" id="toastText"></p>
  `;
    document.body.appendChild(el);
    return el;
}

let timer = null;

export function toast(title, text) {
    const el = ensureToast();
    const t = qs("#toastTitle");
    const p = qs("#toastText");

    if (t) t.textContent = title || "";
    if (p) p.textContent = text || "";

    el.classList.add("toast--show");

    if (timer) clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove("toast--show"), 2200);
}
