import {
    CONFIG
} from "../core/config.js";
import {
    STORAGE_KEYS,
    read,
    write
} from "../core/storage.js";
import {
    applyI18n
} from "../core/i18n.js";

export function getLang() {
    return read(STORAGE_KEYS.lang, CONFIG.defaultLang);
}

export function toggleLang() {
    const current = getLang();
    const next = current === "ka" ? "en" : "ka";
    write(STORAGE_KEYS.lang, next);
    applyI18n();
}
