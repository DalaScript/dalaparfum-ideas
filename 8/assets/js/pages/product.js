document.addEventListener("DOMContentLoaded", () => {
    const wrap = document.getElementById("wrap");

    function getId() {
        const u = new URL(location.href);
        return u.searchParams.get("id");
    }

    function render() {
        const id = getId();
        const p = window.DALA.findProduct(id);
        const lang = window.DALA.state.lang;

        if (!p) {
            wrap.innerHTML = `<div class="notice">Product not found. Go back to <a href="products.html"><b>Products</b></a>.</div>`;
            return;
        }

        const name = p.name[lang] || p.name.en;
        const notes = p.notes[lang] || p.notes.en;

        wrap.innerHTML = `
      <div class="grid" style="grid-template-columns: 1fr 1fr; gap:16px">
        <div class="card" style="box-shadow:none; border-radius:18px">
          <div class="thumb" style="height:320px"></div>
        </div>
        <div>
          <div class="kicker">${escapeHtml(p.brand)} • ${escapeHtml(p.family)}</div>
          <div style="font-weight:900; font-size:28px; margin-top:6px">${escapeHtml(name)}</div>

          <div style="height:10px"></div>
          <div class="small"><b data-i18n="notes"></b>: ${escapeHtml(notes)}</div>

          <div style="height:14px"></div>
          <div class="notice">
            <b data-i18n="in_stock"></b>: ${p.inStock ? "✓" : "✕"}
          </div>

          <div style="height:14px"></div>
          <div class="label" data-i18n="choose_size"></div>
          <select id="sizeSel"></select>

          <div style="height:10px"></div>
          <div class="grid" style="grid-template-columns: 1fr 1fr; gap:12px">
            <div>
              <div class="label" data-i18n="qty"></div>
              <input class="input" id="qty" type="number" min="1" value="1" />
            </div>
            <div>
              <div class="label" data-i18n="price"></div>
              <div class="card" style="padding:12px 14px; box-shadow:none">
                <div style="font-weight:900" id="price">0</div>
              </div>
            </div>
          </div>

          <div style="height:14px"></div>
          <div class="row">
            <a class="btn" href="products.html">← ${window.DALA.t("nav_products")}</a>
            <button class="btn primary" id="addBtn">${window.DALA.t("add_to_cart")}</button>
          </div>
        </div>
      </div>
    `;

        window.DALA.applyTranslations();

        const sizeSel = document.getElementById("sizeSel");
        const qty = document.getElementById("qty");
        const price = document.getElementById("price");
        const addBtn = document.getElementById("addBtn");

        sizeSel.innerHTML = p.sizesMl.map(s => `<option value="${s}">${s} ml</option>`).join("");

        function updatePrice() {
            const s = Number(sizeSel.value);
            const v = Number(p.priceGelBySize[s] || 0);
            price.textContent = window.DALA.moneyGel(v);
        }
        updatePrice();

        sizeSel.addEventListener("change", updatePrice);

        addBtn.addEventListener("click", () => {
            if (!p.inStock) return;
            const s = Number(sizeSel.value);
            const qn = Math.max(1, Number(qty.value || 1));
            window.DALA.addToCart(p.id, s, qn);
            window.DALA.openCartDrawer();
        });
    }

    function escapeHtml(s) {
        return String(s || "")
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }

    render();
    window.addEventListener("dala:lang", render);
});
