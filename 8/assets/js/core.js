(function () {
    const STORAGE = {
        lang: "dala_lang",
        theme: "dala_theme",
        cart: "dala_cart",
        lastOrder: "dala_last_order"
    };

    const state = {
        lang: localStorage.getItem(STORAGE.lang) || "en",
        theme: localStorage.getItem(STORAGE.theme) || "dark"
    };

    function t(key) {
        const dict = window.DALA_DATA?.i18n?. [state.lang] || {};
        return dict[key] || key;
    }

    function setLang(lang) {
        state.lang = (lang === "ka") ? "ka" : "en";
        localStorage.setItem(STORAGE.lang, state.lang);
        applyTranslations();
        window.dispatchEvent(new CustomEvent("dala:lang"));
    }

    function setTheme(theme) {
        state.theme = (theme === "light") ? "light" : "dark";
        localStorage.setItem(STORAGE.theme, state.theme);
        document.documentElement.setAttribute("data-theme", state.theme);
        window.dispatchEvent(new CustomEvent("dala:theme"));
    }

    function toggleTheme() {
        setTheme(state.theme === "dark" ? "light" : "dark");
    }

    function getCart() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE.cart) || "[]");
        } catch {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem(STORAGE.cart, JSON.stringify(cart));
        updateCartBadge();
        window.dispatchEvent(new CustomEvent("dala:cart"));
    }

    function cartKey(item) {
        return `${item.productId}__${item.sizeMl}`;
    }

    function addToCart(productId, sizeMl, qty = 1) {
        const cart = getCart();
        const key = `${productId}__${sizeMl}`;
        const idx = cart.findIndex(i => cartKey(i) === key);
        if (idx >= 0) cart[idx].qty += qty;
        else cart.push({
            productId,
            sizeMl,
            qty
        });
        saveCart(cart);
    }

    function setCartQty(productId, sizeMl, qty) {
        const cart = getCart();
        const key = `${productId}__${sizeMl}`;
        const idx = cart.findIndex(i => cartKey(i) === key);
        if (idx < 0) return;
        cart[idx].qty = qty;
        const filtered = cart.filter(i => i.qty > 0);
        saveCart(filtered);
    }

    function clearCart() {
        saveCart([]);
    }

    function findProduct(productId) {
        return (window.DALA_DATA?.products || []).find(p => p.id === productId);
    }

    function moneyGel(v) {
        const n = Number(v || 0);
        return `${n.toFixed(2)} ₾`;
    }

    function cartSubtotal() {
        const cart = getCart();
        let total = 0;
        for (const item of cart) {
            const p = findProduct(item.productId);
            if (!p) continue;
            const price = Number(p.priceGelBySize?. [item.sizeMl] || 0);
            total += price * item.qty;
        }
        return total;
    }

    function updateCartBadge() {
        const el = document.querySelector("[data-cart-badge]");
        if (!el) return;
        const cart = getCart();
        const count = cart.reduce((s, i) => s + (i.qty || 0), 0);
        el.textContent = String(count);
        el.style.display = count > 0 ? "inline-flex" : "none";
    }

    function setActiveNav() {
        const path = location.pathname.split("/").pop() || "index.html";
        document.querySelectorAll("[data-nav]").forEach(a => {
            const target = a.getAttribute("href");
            a.classList.toggle("active", target === path);
        });
    }

    function applyTranslations() {
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            el.textContent = t(key);
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
            const key = el.getAttribute("data-i18n-placeholder");
            el.setAttribute("placeholder", t(key));
        });
    }

    // CART DRAWER UI
    function openCartDrawer() {
        const drawer = document.querySelector("[data-cart-drawer]");
        if (!drawer) return;
        drawer.classList.add("open");
        renderCartDrawer();
    }

    function closeCartDrawer() {
        const drawer = document.querySelector("[data-cart-drawer]");
        if (!drawer) return;
        drawer.classList.remove("open");
    }

    function renderCartDrawer() {
        const body = document.querySelector("[data-cart-body]");
        const totalEl = document.querySelector("[data-cart-subtotal]");
        if (!body || !totalEl) return;

        const cart = getCart();
        if (cart.length === 0) {
            body.innerHTML = `<div class="small">${t("cart_empty")}</div>`;
            totalEl.textContent = moneyGel(0);
            return;
        }

        const lines = cart.map(item => {
            const p = findProduct(item.productId);
            if (!p) return "";
            const name = p.name[state.lang] || p.name.en;
            const price = Number(p.priceGelBySize?. [item.sizeMl] || 0);
            const lineTotal = price * item.qty;

            return `
        <div class="cart-item">
          <div class="cart-thumb"></div>
          <div>
            <div class="cart-title">${escapeHtml(name)}</div>
            <div class="cart-sub">${escapeHtml(p.brand)} • ${item.sizeMl}ml • ${moneyGel(price)} × ${item.qty} = ${moneyGel(lineTotal)}</div>
          </div>
          <div class="cart-actions">
            <button class="qtybtn" data-dec="${p.id}" data-size="${item.sizeMl}">−</button>
            <button class="qtybtn" data-inc="${p.id}" data-size="${item.sizeMl}">+</button>
            <button class="qtybtn" data-del="${p.id}" data-size="${item.sizeMl}">×</button>
          </div>
        </div>
      `;
        }).join("");

        body.innerHTML = lines;
        totalEl.textContent = moneyGel(cartSubtotal());

        body.querySelectorAll("[data-dec]").forEach(btn => {
            btn.addEventListener("click", () => {
                const pid = btn.getAttribute("data-dec");
                const size = Number(btn.getAttribute("data-size"));
                const cart = getCart();
                const item = cart.find(i => i.productId === pid && i.sizeMl === size);
                const qty = (item?.qty || 1) - 1;
                setCartQty(pid, size, qty);
            });
        });

        body.querySelectorAll("[data-inc]").forEach(btn => {
            btn.addEventListener("click", () => {
                const pid = btn.getAttribute("data-inc");
                const size = Number(btn.getAttribute("data-size"));
                addToCart(pid, size, 1);
            });
        });

        body.querySelectorAll("[data-del]").forEach(btn => {
            btn.addEventListener("click", () => {
                const pid = btn.getAttribute("data-del");
                const size = Number(btn.getAttribute("data-size"));
                setCartQty(pid, size, 0);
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

    // INIT
    function initShell() {
        document.documentElement.setAttribute("data-theme", state.theme);
        setActiveNav();
        updateCartBadge();
        applyTranslations();

        const langBtn = document.querySelector("[data-lang-toggle]");
        if (langBtn) {
            langBtn.addEventListener("click", () => setLang(state.lang === "en" ? "ka" : "en"));
            langBtn.textContent = state.lang.toUpperCase();
            window.addEventListener("dala:lang", () => (langBtn.textContent = state.lang.toUpperCase()));
        }

        const themeBtn = document.querySelector("[data-theme-toggle]");
        if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

        const cartBtn = document.querySelector("[data-open-cart]");
        if (cartBtn) cartBtn.addEventListener("click", openCartDrawer);

        const drawer = document.querySelector("[data-cart-drawer]");
        if (drawer) {
            drawer.addEventListener("click", (e) => {
                if (e.target === drawer) closeCartDrawer();
            });
            const closeBtn = drawer.querySelector("[data-close-cart]");
            if (closeBtn) closeBtn.addEventListener("click", closeCartDrawer);
        }

        window.addEventListener("dala:cart", renderCartDrawer);
        window.DALA = {
            STORAGE,
            state,
            t,
            setLang,
            setTheme,
            toggleTheme,
            getCart,
            saveCart,
            addToCart,
            setCartQty,
            clearCart,
            findProduct,
            moneyGel,
            cartSubtotal,
            openCartDrawer,
            closeCartDrawer,
            applyTranslations
        };
    }

    document.addEventListener("DOMContentLoaded", initShell);
})();
