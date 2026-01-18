document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("grid");
    const q = document.getElementById("q");
    const family = document.getElementById("family");
    const brand = document.getElementById("brand");
    const size = document.getElementById("size");
    const resetBtn = document.getElementById("resetBtn");

    function unique(arr) {
        return Array.from(new Set(arr)).sort();
    }

    function fillSelect(select, values) {
        const allLabel = window.DALA.t("all");
        select.innerHTML = [`<option value="">${escapeHtml(allLabel)}</option>`]
            .concat(values.map(v => `<option value="${escapeAttr(v)}">${escapeHtml(v)}</option>`))
            .join("");
    }

    function initFilters() {
        const products = window.DALA_DATA.products;
        fillSelect(family, unique(products.map(p => p.family)));
        fillSelect(brand, unique(products.map(p => p.brand)));
        fillSelect(size, unique(products.flatMap(p => p.sizesMl)).map(String));
    }

    function match(p) {
        const lang = window.DALA.state.lang;
        const text = (q.value || "").trim().toLowerCase();
        const fam = family.value;
        const br = brand.value;
        const sz = size.value ? Number(size.value) : null;

        const name = (p.name[lang] || p.name.en || "").toLowerCase();
        const b = (p.brand || "").toLowerCase();

        if (text) {
            if (!name.includes(text) && !b.includes(text)) return false;
        }
        if (fam && p.family !== fam) return false;
        if (br && p.brand !== br) return false;
        if (sz && !p.sizesMl.includes(sz)) return false;

        return true;
    }

    function render() {
        const lang = window.DALA.state.lang;
        const list = window.DALA_DATA.products.filter(match);

        if (list.length === 0) {
            grid.innerHTML = `<div class="card notice">No results.</div>`;
            return;
        }

        grid.innerHTML = list.map(p => {
            const name = p.name[lang] || p.name.en;
            const price = p.priceGelBySize[5] ?? p.priceGelBySize[p.sizesMl[0]];
            const stock = p.inStock;

            return `
        <div class="card product-card">
          <div class="thumb"></div>
          <div class="pmeta">
            <div>
              <div class="pname">${escapeHtml(name)}</div>
              <div class="kicker">${escapeHtml(p.brand)} • ${escapeHtml(p.family)}</div>
            </div>
            <div class="price">${window.DALA.moneyGel(price)}</div>
          </div>
          <div class="pdesc">${escapeHtml(p.notes[lang] || p.notes.en)}</div>
          <div class="row">
            <a class="btn" href="product.html?id=${encodeURIComponent(p.id)}">${window.DALA.t("view")}</a>
            ${
              stock
                ? `<button class="btn primary" data-add="${p.id}">${window.DALA.t("add_to_cart")}</button>`
                : `<span class="kicker">${window.DALA.t("out_of_stock")}</span>`
            }
          </div>
        </div>
      `;
        }).join("");

        grid.querySelectorAll("[data-add]").forEach(btn => {
            btn.addEventListener("click", () => {
                const pid = btn.getAttribute("data-add");
                window.DALA.addToCart(pid, 5, 1);
                window.DALA.openCartDrawer();
            });
        });
    }

    function reset() {
        q.value = "";
        family.value = "";
        brand.value = "";
        size.value = "";
        render();
    }

    function escapeHtml(s) {
        return String(s || "")
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }

    function escapeAttr(s) {
        return String(s || "").replaceAll('"', "&quot;");
    }

    initFilters();
    render();

    [q, family, brand, size].forEach(el => el.addEventListener("input", render));
    [family, brand, size].forEach(el => el.addEventListener("change", render));
    resetBtn.addEventListener("click", reset);

    window.addEventListener("dala:lang", () => {
        initFilters();
        render();
    });
});
