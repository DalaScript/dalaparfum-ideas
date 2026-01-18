import {
    products
} from "../../data/products.js";
import {
    qs,
    on
} from "../../core/dom.js";
import {
    buildBrandOptions,
    buildSizeOptions,
    applyFilters
} from "./filters.js";
import {
    renderProductGrid
} from "./render-list.js";
import {
    applyI18n
} from "../../core/i18n.js";
import {
    applyImageFallback
} from "../../core/images.js";

function fillSelect(selectEl, options, labelFn = (x) => x) {
    selectEl.innerHTML = options.map((opt) => {
        const value = String(opt);
        const label = labelFn(opt);
        return `<option value="${value}">${label}</option>`;
    }).join("");
}

export function initShop() {
    const grid = qs("#productGrid");
    const brandSelect = qs("#brandSelect");
    const sizeSelect = qs("#sizeSelect");
    const searchInput = qs("#searchInput");

    if (!grid || !brandSelect || !sizeSelect || !searchInput) return;

    // Fill selects
    const brandOptions = buildBrandOptions(products);
    fillSelect(brandSelect, brandOptions, (opt) => (opt === "all" ? "All brands" : opt));

    const sizeOptions = buildSizeOptions(products);
    fillSelect(sizeSelect, sizeOptions, (opt) => (opt === "all" ? "All sizes" : `${opt}ml`));

    function rerender() {
        const state = {
            query: searchInput.value,
            brand: brandSelect.value,
            size: sizeSelect.value
        };
        const filtered = applyFilters(products, state);
        renderProductGrid(grid, filtered);
        applyImageFallback(grid);
    }

    // Events
    on(searchInput, "input", rerender);
    on(brandSelect, "change", rerender);
    on(sizeSelect, "change", rerender);

    // initial render
    rerender();

    // Ensure dynamic strings update after language toggle
    // (base i18n handles [data-i18n] only; cards are generated HTML)
    applyI18n();
}
