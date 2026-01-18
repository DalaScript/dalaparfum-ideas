import {
    storage
} from "../core/storage.js";
import {
    qsa,
    on
} from "../core/dom.js";

const STORAGE_KEY = "dalaparfum.theme";

export function initThemeToggle() {
    const root = document.documentElement;
    const saved = storage.get(STORAGE_KEY, null);

    const initialTheme = saved || root.dataset.theme || "dark";
    root.dataset.theme = initialTheme;

    const buttons = qsa('[data-theme]');
    updateButtons(buttons, initialTheme);

    buttons.forEach((btn) => {
        on(btn, "click", () => {
            const theme = btn.dataset.theme;
            if (!theme) return;
            root.dataset.theme = theme;
            storage.set(STORAGE_KEY, theme);
            updateButtons(buttons, theme);
        });
    });
}

function updateButtons(buttons, activeTheme) {
    buttons.forEach((b) => {
        b.classList.toggle("toggle__btn--active", b.dataset.theme === activeTheme);
    });
}
