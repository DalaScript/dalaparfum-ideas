import {
    PRODUCTS,
    COLLECTIONS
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

renderBreadcrumb([{
        label: "Home",
        href: "index.html"
    },
    {
        label: t("shop_title")
    }
]);

const lang = getLang();
const grid = document.getElementById("shopGrid");
const qEl = document.getElementById("q");
const familyEl = document.getElementById("family");
const genderEl = document.getElementById("gender");
const sizeEl = document.getElementById("size");
const sortEl = document.getElementById("sort");

function fillSelects() {
    familyEl.innerHTML = `
    <option value="all">${t("filter_family")}: ${t("gender_all")}</option>
    ${COLLECTIONS.map(c => `<option value="${c.id}">${lang === "ka" ? c.ka : c.en}</option>`).join("")}
  `;
    genderEl.innerHTML = `
    <option value="all">${t("filter_gender")}: ${t("gender_all")}</option>
    <option value="men">${t("gender_men")}</option>
    <option value="women">${t("gender_women")}</option>
    <option value="unisex">${t("gender_unisex")}</option>
  `;
    sizeEl.innerHTML = `
    <option value="all">${t("filter_size")}: ${t("gender_all")}</option>
    <option value="3">3 ${t("size_ml")}</option>
    <option value="5">5 ${t("size_ml")}</option>
    <option value="10">10 ${t("size_ml")}</option>
  `;
    sortEl.innerHTML = `
    <option value="pop">${t("sort_pop")}</option>
    <option value="pa">${t("sort_price_asc")}</option>
    <option value="pd">${t("sort_price_desc")}</option>
  `;
}
fillSelects();
applyI18n();

function minPrice(p) {
    return Math.min(...Object.values(p.priceBySize));
}

function matches(p, q, family, gender, size) {
    const text = (p.brand + " " + p.name[lang] + " " + p.short[lang] + " " + p.notes[lang].join(" ")).toLowerCase();
    if (q && !text.includes(q.toLowerCase())) return false;
    if (family !== "all" && p.family !== family) return false;
    if (gender !== "all" && p.gender !== gender) return false;
    if (size !== "all" && !p.sizes.includes(Number(size))) return false;
    return true;
}

function sortList(list, mode) {
    if (mode === "pa") return [...list].sort((a, b) => minPrice(a) - minPrice(b));
    if (mode === "pd") return [...list].sort((a, b) => minPrice(b) - minPrice(a));
    return list; // recommended default
}

function render() {
    const q = qEl.value.trim();
    const family = familyEl.value;
    const gender = genderEl.value;
    const size = sizeEl.value;
    const sort = sortEl.value;

    let list = PRODUCTS.filter(p => matches(p, q, family, gender, size));
    list = sortList(list, sort);

    grid.innerHTML = list.map(p => {
        const from = minPrice(p);
        const defaultSize = p.sizes[0];
        return `
      <article class="card product-card">
        <a class="product-card__img" href="product.html?id=${encodeURIComponent(p.id)}">
          <img src="${p.images[0]}" alt="${p.brand} ${p.name[lang]}">
        </a>
        <div class="product-card__body">
          <h3 class="product-card__title">${p.brand} — ${p.name[lang]}</h3>
          <p class="product-card__meta">${p.short[lang]}</p>
          <div class="product-card__row">
            <span class="price">From ${from}₾</span>
            <button class="btn" data-add="${p.id}" data-size="${defaultSize}" type="button">
              ${t("add_to_cart")} • ${defaultSize}${t("size_ml")}
            </button>
          </div>
        </div>
      </article>
    `;
    }).join("");

    grid.querySelectorAll("[data-add]").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-add");
            const sizeMl = Number(btn.getAttribute("data-size"));
            addToCart({
                productId: id,
                sizeMl,
                qty: 1
            });

            const badge = document.getElementById("cartCount");
            if (badge) badge.textContent = String(cartCount());
        });
    });
}

["input", "change"].forEach(ev => {
    qEl.addEventListener(ev, render);
    familyEl.addEventListener(ev, render);
    genderEl.addEventListener(ev, render);
    sizeEl.addEventListener(ev, render);
    sortEl.addEventListener(ev, render);
});

render();
