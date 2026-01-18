import {
    I18N,
    STORAGE
} from "./i18n.js";
import {
    cartCount
} from "./cart.js";

export function getLang() {
    return localStorage.getItem(STORAGE.lang) || "en";
}

export function setLang(lang) {
    localStorage.setItem(STORAGE.lang, lang);
    applyI18n();
}

export function getTheme() {
    return localStorage.getItem(STORAGE.theme) || "dark";
}

export function setTheme(theme) {
    localStorage.setItem(STORAGE.theme, theme);
    document.documentElement.setAttribute("data-theme", theme);
}

export function t(key) {
    const lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || key;
}

export function applyI18n() {
    const lang = getLang();
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const k = el.getAttribute("data-i18n");
        el.textContent = (I18N[lang] && I18N[lang][k]) || el.textContent;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const k = el.getAttribute("data-i18n-placeholder");
        el.setAttribute("placeholder", (I18N[lang] && I18N[lang][k]) || "");
    });

    // toggle active pills if present
    const en = document.getElementById("langEN");
    const ka = document.getElementById("langKA");
    if (en && ka) {
        en.classList.toggle("is-active", lang === "en");
        ka.classList.toggle("is-active", lang === "ka");
    }
}

export function mountHeaderFooter() {
    const headerMount = document.getElementById("headerMount");
    const footerMount = document.getElementById("footerMount");

    const loads = [];

    if (headerMount) {
        loads.push(fetch("partials/header.html").then(r => r.text()).then(html => {
            headerMount.innerHTML = html;
        }));
    }
    if (footerMount) {
        loads.push(fetch("partials/footer.html").then(r => r.text()).then(html => {
            footerMount.innerHTML = html;
        }));
    }

    return Promise.all(loads).then(() => {
        // year
        const y = document.getElementById("year");
        if (y) y.textContent = String(new Date().getFullYear());

        // theme
        setTheme(getTheme());

        // menu
        const menuBtn = document.getElementById("menuBtn");
        const mobileMenu = document.getElementById("mobileMenu");
        if (menuBtn && mobileMenu) {
            menuBtn.addEventListener("click", () => {
                const hidden = mobileMenu.hasAttribute("hidden");
                if (hidden) mobileMenu.removeAttribute("hidden");
                else mobileMenu.setAttribute("hidden", "");
            });
        }

        // lang
        const langEN = document.getElementById("langEN");
        const langKA = document.getElementById("langKA");
        if (langEN) langEN.addEventListener("click", () => setLang("en"));
        if (langKA) langKA.addEventListener("click", () => setLang("ka"));

        // theme toggle
        const themeToggle = document.getElementById("themeToggle");
        if (themeToggle) {
            themeToggle.addEventListener("click", () => {
                const next = getTheme() === "dark" ? "light" : "dark";
                setTheme(next);
            });
        }

        // cart badge
        const count = document.getElementById("cartCount");
        if (count) count.textContent = String(cartCount());

        // apply i18n last (after header/footer injected)
        applyI18n();
    });
}

export function renderBreadcrumb(items) {
    const el = document.getElementById("breadcrumb");
    if (!el) return;

    el.innerHTML = "";
    items.forEach((it, idx) => {
        if (idx > 0) {
            const sep = document.createElement("span");
            sep.className = "sep";
            sep.textContent = "›";
            el.appendChild(sep);
        }
        if (it.href) {
            const a = document.createElement("a");
            a.href = it.href;
            a.textContent = it.label;
            el.appendChild(a);
        } else {
            const s = document.createElement("span");
            s.textContent = it.label;
            el.appendChild(s);
        }
    });
}
