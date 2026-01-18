import {
    PRODUCTS
} from "./data.js";
import {
    readCart,
    updateQty,
    clearCart,
    cartCount
} from "./cart.js";
import {
    getLang,
    t,
    renderBreadcrumb,
    applyI18n
} from "./ui.js";

renderBreadcrumb([{
        label: "Home",
        href: "index.html"
    },
    {
        label: t("checkout_title")
    }
]);

applyI18n();

const lang = getLang();
const rows = document.getElementById("cartRows");
const totalEl = document.getElementById("total");
const emptyEl = document.getElementById("cartEmpty");
const wrapEl = document.getElementById("cartWrap");

function priceFor(productId, sizeMl) {
    const p = PRODUCTS.find(x => x.id === productId);
    if (!p) return 0;
    return p.priceBySize[String(sizeMl)] || 0;
}

function render() {
    const items = readCart();

    if (!items.length) {
        emptyEl.hidden = false;
        wrapEl.hidden = true;
        const badge = document.getElementById("cartCount");
        if (badge) badge.textContent = String(cartCount());
        return;
    }

    emptyEl.hidden = true;
    wrapEl.hidden = false;

    let total = 0;

    rows.innerHTML = items.map(it => {
        const p = PRODUCTS.find(x => x.id === it.productId);
        const line = (priceFor(it.productId, it.sizeMl) * it.qty);
        total += line;

        return `
      <tr>
        <td>
          <strong>${p.brand} — ${p.name[lang]}</strong><br/>
          <span class="muted" style="font-size:13px">${p.short[lang]}</span>
        </td>
        <td>${it.sizeMl} ${t("size_ml")}</td>
        <td>
          <input class="input" style="width:86px" type="number" min="1" value="${it.qty}" data-qty="${it.key}">
        </td>
        <td><strong>${line}₾</strong></td>
      </tr>
    `;
    }).join("");

    totalEl.textContent = `${total}₾`;

    rows.querySelectorAll("[data-qty]").forEach(inp => {
        inp.addEventListener("change", () => {
            const key = inp.getAttribute("data-qty");
            const qty = Math.max(1, Number(inp.value || 1));
            updateQty(key, qty);
            render();
            const badge = document.getElementById("cartCount");
            if (badge) badge.textContent = String(cartCount());
        });
    });

    const badge = document.getElementById("cartCount");
    if (badge) badge.textContent = String(cartCount());
}

render();

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");

document.getElementById("placeOrder").addEventListener("click", () => {
    const items = readCart();
    if (!items.length) {
        render();
        return;
    }

    const fullName = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const city = document.getElementById("city").value.trim();
    const address = document.getElementById("address").value.trim();

    if (!fullName || !phone || !city || !address) {
        modalTitle.textContent = "Missing information";
        modalBody.textContent = "Please fill full name, phone, city and address.";
        modal.hidden = false;
        return;
    }

    // Save lightweight order summary (optional)
    const order = {
        id: "DP-" + Math.random().toString(16).slice(2, 8).toUpperCase(),
        createdAt: new Date().toISOString(),
        customer: {
            fullName,
            phone,
            city,
            address,
            note: document.getElementById("note").value.trim()
        },
        items
    };
    localStorage.setItem("dp_last_order", JSON.stringify(order));

    clearCart();
    const badge = document.getElementById("cartCount");
    if (badge) badge.textContent = "0";

    modalTitle.textContent = t("order_success_title");
    modalBody.textContent = `${t("order_success_body")} (Order: ${order.id})`;
    modal.hidden = false;

    render();
});

document.getElementById("closeModal").addEventListener("click", () => {
    modal.hidden = true;
});
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
});
