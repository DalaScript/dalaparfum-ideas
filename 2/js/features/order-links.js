import {
    SOCIAL
} from "../config/social.js";
import {
    t
} from "../data/i18n.js";
import {
    buildWhatsAppUrl
} from "./whatsapp-order.js";

export function buildOrderMessage(lang, productName, sizeMl) {
    const template = t(lang, "product.order.messageTemplate", "");
    return template
        .replace("{product}", productName)
        .replace("{size}", String(sizeMl));
}

export function buildOrderLinks({
    lang,
    productName,
    sizeMl
}) {
    const message = buildOrderMessage(lang, productName, sizeMl);

    return {
        message,
        whatsappUrl: buildWhatsAppUrl(SOCIAL.whatsappPhoneE164, message),
        instagramUrl: SOCIAL.instagramUrl,
        facebookUrl: SOCIAL.facebookUrl,
    };
}

export async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        return false;
    }
}
