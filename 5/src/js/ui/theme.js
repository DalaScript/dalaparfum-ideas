import {
    CONFIG
} from "../core/config.js";
import {
    STORAGE_KEYS,
    read,
    write
} from "../core/storage.js";

export function getTheme() {
    return read(STORAGE_KEYS.theme, CONFIG.defaultTheme);
}

export function setTheme(theme) {
    if (!CONFIG.supportedThemes.includes(theme)) return;
    write(STORAGE_KEYS.theme, theme);
    document.documentElement.setAttribute("data-theme", theme);
}

export function toggleTheme() {
    const current = getTheme();
    setTheme(current === "dark" ? "light" : "dark");
}
