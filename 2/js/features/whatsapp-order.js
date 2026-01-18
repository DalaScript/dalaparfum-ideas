export function buildWhatsAppUrl(phoneE164, message) {
    // wa.me expects digits only (no +)
    const digits = String(phoneE164 || "").replace(/[^\d]/g, "");
    const text = encodeURIComponent(message || "");
    return `https://wa.me/${digits}?text=${text}`;
}
