import {
    CONFIG
} from "../../core/config.js";
import {
    STORAGE_KEYS,
    read,
    write
} from "../../core/storage.js";

export function canOpenWhatsApp() {
    const last = read(STORAGE_KEYS.lastWhatsAppTs, 0);
    const now = Date.now();
    const cdMs = CONFIG.whatsappCooldownSeconds * 1000;

    const remaining = Math.max(0, cdMs - (now - last));
    return {
        ok: remaining === 0,
        remainingMs: remaining
    };
}

export function markWhatsAppOpened() {
    write(STORAGE_KEYS.lastWhatsAppTs, Date.now());
}
