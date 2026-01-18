document.addEventListener("DOMContentLoaded", () => {
    const summary = document.getElementById("summary");
    const sumTotal = document.getElementById("sumTotal");

    const fullName = document.getElementById("fullName");
    const phone = document.getElementById("phone");
    const city = document.getElementById("city");
    const address = document.getElementById("address");

    const placeOrder = document.getElementById("placeOrder");

    function render() {
        const cart = window.DALA.getCart();
        const lang = window.DALA.state.lang;

        if (cart.length === 0) {
            summary.innerHTML = `<div class="small">${window.DALA.t("cart_empty")}</div>`;
            sumTotal.textContent = window.DALA.moneyGel(0);
            return;
        }

        summary.innerHTML = cart.map(item => {
            const p = window.DALA.findProduct(item.productId);
            if (!p) return "";
            const name = p.name[lang] || p.name.en;
            const price = Number(p.priceGelBySize[item.sizeMl] || 0);
            return `
        <div class="row" style="justify-content:space-between; align-items:flex-start; padding:10px 0; border-bottom:1px solid var(--border)">
          <div>
            <div style="font-weight:800">${escapeHtml(name)}</div>
            <div class="kicker">${escapeHtml(p.brand)} • ${item.sizeMl}ml • ${item.qty}x</div>
          </div>
          <div style="font-weight:800">${window.DALA.moneyGel(price * item.qty)}</div>
        </div>
      `;
        }).join("");

        sumTotal.textContent = window.DALA.moneyGel(window.DALA.cartSubtotal());
    }

    function validate() {
        const f = (fullName.value || "").trim();
        const p = (phone.value || "").trim();
        const c = (city.value || "").trim();
        const a = (address.value || "").trim();
        if (!f || !p || !c || !a) return false;
        if (window.DALA.getCart().length === 0) return false;
        return true;
    }

    placeOrder.addEventListener("click", () => {
        if (!validate()) {
            alert("Please fill all fields and make sure cart is not empty.");
            return;
        }

        const order = {
            createdAt: new Date().toISOString(),
            customer: {
                fullName: fullName.value.trim(),
                phone: phone.value.trim(),
                city: city.value.trim(),
                address: address.value.trim()
            },
            cart: window.DALA.getCart(),
            subtotal: window.DALA.cartSubtotal()
        };

        localStorage.setItem(window.DALA.STORAGE.lastOrder, JSON.stringify(order));
        window.DALA.clearCart();

        alert(`${window.DALA.t("order_success")}\n${window.DALA.t("order_success_sub")}`);
        render();
    });

    function escapeHtml(s) {
        return String(s || "")
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }

    render();
    window.addEventListener("dala:cart", render);
    window.addEventListener("dala:lang", render);
});
