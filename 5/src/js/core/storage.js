export const STORAGE_KEYS = {
    lang: "dala_lang",
    theme: "dala_theme",
    cart: "dala_cart",
    lastWhatsAppTs: "dala_last_whatsapp_ts"
};

export function read(key, fallback = null) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

export function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

export function remove(key) {
    localStorage.removeItem(key);
}
