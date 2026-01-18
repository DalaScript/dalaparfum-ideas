import {
    pageHref
} from "./paths.js";

export function applyImageFallback(root = document) {
    const fallback = pageHref("assets/images/placeholders/product-placeholder.jpg");
    root.querySelectorAll("img").forEach((img) => {
        img.addEventListener("error", () => {
            if (img.dataset.fallbackApplied) return;
            img.dataset.fallbackApplied = "1";
            img.src = fallback;
        });
    });
}
