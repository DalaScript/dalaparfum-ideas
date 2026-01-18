document.addEventListener("DOMContentLoaded", () => {
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());

    function render() {
        const grid = document.getElementById("featuredGrid");
        if (!grid) return;
        const {
            products
        } = window.DALA_DATA;
        const lang = window.DALA.state.lang;

        const featured = products.filter(p => p.featured);
        grid.innerHTML = featured.map(p => {
            const name = p.name[lang] || p.name.en;
            const price = p.priceGelBySize[5]; // show 5ml as default preview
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
            <button class="btn primary" data-quickadd="${p.id}">${window.DALA.t("add_to_cart")}</button>
          </div>
        </div>
      `;
        }).join("");

        grid.querySelectorAll("[data-quickadd]").forEach(btn => {
            btn.addEventListener("click", () => {
                const pid = btn.getAttribute("data-quickadd");
                window.DALA.addToCart(pid, 5, 1);
                window.DALA.openCartDrawer();
            });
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
