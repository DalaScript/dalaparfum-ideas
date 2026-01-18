import {
    storage
} from "../core/storage.js";
import {
    qsa,
    on
} from "../core/dom.js";
import {
    t
} from "../data/i18n.js";

const STORAGE_KEY = "dalaparfum.lang";

export function initLangToggle() {
    const html = document.documentElement;
    const saved = storage.get(STORAGE_KEY, null);
    const initialLang = saved || html.lang || "ka";

    setLanguage(initialLang);

    const buttons = qsa("[data-lang]");
    updateButtons(buttons, initialLang);

    buttons.forEach((btn) => {
        on(btn, "click", () => {
            const lang = btn.dataset.lang;
            if (!lang) return;
            setLanguage(lang);
            storage.set(STORAGE_KEY, lang);
            updateButtons(buttons, lang);
        });
    });
}

export function setLanguage(lang) {
    const html = document.documentElement;
    html.lang = lang;

    // Translate all elements using data-i18n
    qsa("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (!key) return;
        const translated = t(lang, key, el.textContent?.trim() || "");
        if (translated) el.textContent = translated;
    });

    // Translate placeholders
    qsa("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (!key) return;
        const translated = t(lang, key, "");
        if (translated) el.setAttribute("placeholder", translated);
    });
}

function updateButtons(buttons, activeLang) {
    buttons.forEach((b) => {
        b.classList.toggle("toggle__btn--active", b.dataset.lang === activeLang);
    });
}
