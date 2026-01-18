import {
    t
} from "../../core/i18n.js";

export function validateCheckoutForm({
    fullName,
    phone,
    city,
    address
}) {
    const errors = {};
    if (!fullName || fullName.trim().length < 2) errors.fullName = t("form_err_name");
    if (!phone || phone.trim().length < 6) errors.phone = t("form_err_phone");
    if (!city || city.trim().length < 2) errors.city = t("form_err_city");
    if (!address || address.trim().length < 5) errors.address = t("form_err_address");
    return {
        ok: Object.keys(errors).length === 0,
        errors
    };
}
