import {
    PRODUCTS
} from "./data.js";
import {
    addToCart,
    cartCount
} from "./cart.js";
import {
    getLang,
    t,
    renderBreadcrumb,
    applyI18n
} from "./ui.js";

const params = new URLSearchParams(location.search);
const id = params.get("id");

const lang = getLang();
const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];

renderBreadcrumb([{
        label: "Home",
        href: "index.html"
    },
    {
        label: t("shop_title"),
        href: "shop.html"
    },
    {
        label: `${p.brand} — ${p.name[lang]}`
    }
]);

applyI18n();

const title = document.getElementById("title");
const short = document.getElementById("short");
const about = document.getElementById("about");
const notes = document.getElementById("notes");
const mainImg = document.getElementById("mainImg");
const thumbs = document.getElementById("thumbs");
const sizes = document.getElementById("sizes");
const priceEl = document.getElementById("price");

title.textContent = `${p.brand} — ${p.name[lang]}`;
short.textContent = p.short[lang];
about.textContent = p.short[lang];

notes.innerHTML = p.notes[lang].map(n => `<li>${n}</li>`).join("");

mainImg.src = p.images[0];
mainImg.alt = `${p.brand} ${p.name[lang]}`;

let activeImg = 0;
thumbs.innerHTML = p.images.map((src, idx) => `
  <div class="thumb ${idx === 0 ? "is-active" : ""}" data-idx="${idx}">
    <img src="${src}" alt="">
  </div>
`).join("");

thumbs.querySelectorAll(".thumb").forEach(el => {
    el.addEventListener("click", () => {
        const idx = Number(el.getAttribute("data-idx"));
        activeImg = idx;
        mainImg.src = p.images[idx];
        thumbs.querySelectorAll(".thumb").forEach(t => t.classList.remove("is-active"));
        el.classList.add("is-active");
    });
});

let selectedSize = p.sizes[0];

function renderSizes() {
    sizes.innerHTML = p.sizes.map(s => {
        const isActive = s === selectedSize;
        return `<button class="pill ${isActive ? "is-active" : ""}" type="button" data-size="${s}">
      ${s} ${t("size_ml")} • ${p.priceBySize[String(s)]}₾
    </button>`;
    }).join("");

    priceEl.textContent = `${p.priceBySize[String(selectedSize)]}₾`;

    sizes.querySelectorAll("[data-size]").forEach(btn => {
        btn.addEventListener("click", () => {
            selectedSize = Number(btn.getAttribute("data-size"));
            renderSizes();
        });
    });
}
renderSizes();

const qtyEl = document.getElementById("qty");
document.getElementById("minus").addEventListener("click", () => {
    qtyEl.value = String(Math.max(1, Number(qtyEl.value) - 1));
});
document.getElementById("plus").addEventListener("click", () => {
    qtyEl.value = String(Number(qtyEl.value) + 1);
});

document.getElementById("addBtn").addEventListener("click", () => {
    const qty = Math.max(1, Number(qtyEl.value || 1));
    addToCart({
        productId: p.id,
        sizeMl: selectedSize,
        qty
    });

    const badge = document.getElementById("cartCount");
    if (badge) badge.textContent = String(cartCount());
});
