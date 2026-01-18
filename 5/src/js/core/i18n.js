import {
    CONFIG
} from "./config.js";
import {
    STORAGE_KEYS,
    read,
    write
} from "./storage.js";

const DICT = {
    en: {
        home_title: "Luxury decants, delivered across Georgia",
        home_subtitle: "Original branded perfumes in 3ml, 5ml and 10ml bottles.",
        home_cta_shop: "Shop now",
        home_cta_how: "How it works",
        home_card_label: "Decant sizes",
        home_card_note: "Clean decanting process and careful packaging.",

        home_blocks_title: "Simple ordering",
        home_blocks_text: "Add items to cart, fill your details, and send the order via WhatsApp.",
        home_blocks_link: "Delivery & Payment",

        home_auth_title: "Authenticity & process",
        home_auth_text: "We decant from original bottles with a clean and consistent process.",
        home_auth_link: "Learn more",

        shop_title: "Shop",
        shop_subtitle: "Original branded perfume decants.",
        shop_search_label: "Search",
        shop_filter_brand: "Brand",
        shop_filter_size: "Size",

        nav_shop: "Shop",
        nav_how: "How it works",
        nav_delivery: "Delivery & Payment",
        nav_auth: "Authenticity & Process",
        nav_faq: "FAQ",
        nav_cart: "Cart",

        footer_about: "DalaParfum",
        footer_about_text: "Original branded perfume decants in 3ml, 5ml, 10ml.",
        footer_pages: "Pages",
        footer_social: "Social",

        how_title: "How it works",
        how_p1: "Choose a perfume, select size (3ml / 5ml / 10ml), and add to cart.",
        how_p2: "Go to checkout, fill your details (name, phone, city, address).",
        how_p3: "After checkout, a WhatsApp message is generated automatically and you send the order to us.",
        how_p4: "We confirm availability and send you bank transfer details (TBC / BOG). Then we deliver across Georgia.",

        dp_title: "Delivery & Payment",
        dp_delivery_title: "Delivery",
        dp_delivery_text: "We deliver across Georgia. Delivery time and cost depend on your city.",
        dp_payment_title: "Payment",
        dp_payment_text: "Bank transfer only: TBC Bank or Bank of Georgia (BOG). Details are shared after we confirm your order.",
        dp_note: "Please double-check your phone number and address during checkout.",

        ap_title: "Authenticity & Process",
        ap_p1: "We sell decants from original branded perfumes. Decant sizes: 3ml / 5ml / 10ml.",
        ap_p2: "We use clean tools and careful handling to keep the scent quality consistent.",
        ap_p3: "Packaging is done securely to reduce leakage risk during delivery.",
        ap_disclaimer_title: "Disclaimer",
        ap_disclaimer_text: "Bottle/box images may differ until we upload our own photos. The fragrance is the original brand.",

        faq_title: "FAQ",
        faq_q1: "Are these original perfumes?",
        faq_a1: "Yes, we decant from original branded perfumes into smaller bottles.",
        faq_q2: "What sizes do you sell?",
        faq_a2: "3ml, 5ml, and 10ml.",
        faq_q3: "How do I pay?",
        faq_a3: "Bank transfer only (TBC or BOG) after we confirm your order via WhatsApp.",
        faq_q4: "Do you accept returns?",
        faq_a4: "At the moment, we do not offer returns.",

        cart_title: "Cart",
        cart_empty: "Your cart is empty.",
        cart_go_shop: "Go to shop",
        cart_continue: "Continue shopping",
        cart_checkout: "Checkout",
        cart_total: "Total",
        cart_remove: "Remove",
        cart_each: "each",

        checkout_title: "Checkout",
        checkout_subtitle: "Fill your details and send the order via WhatsApp.",
        checkout_fullname: "Full name",
        checkout_phone: "Phone",
        checkout_city: "City",
        checkout_address: "Address",
        checkout_send: "Send order via WhatsApp",
        checkout_back: "Back to cart",
        checkout_payment_note: "Payment method: bank transfer (TBC / BOG). Delivery across Georgia.",
        checkout_summary: "Order summary",
        checkout_total: "Total",
        checkout_cooldown_note: "WhatsApp button has a cooldown to prevent spam.",

        form_err_name: "Please enter full name.",
        form_err_phone: "Please enter phone number.",
        form_err_city: "Please enter city.",
        form_err_address: "Please enter address.",
        toast_fix_form_title: "Fix the form",
        toast_fix_form_text: "Please fill required fields.",
        toast_wait_title: "Please wait",
        toast_opened_title: "WhatsApp opened",
        toast_opened_text: "Your order message is ready to send."
    },
    ka: {
        home_title: "ლუქს დეკანტები მიწოდებით მთელ საქართველოში",
        home_subtitle: "ორიგინალი ბრენდული სუნამოები 3მლ, 5მლ და 10მლ ბოთლებში.",
        home_cta_shop: "შოპი",
        home_cta_how: "როგორ მუშაობს",
        home_card_label: "ზომები",
        home_card_note: "სუფთა დეკანტის პროცესი და ფრთხილი შეფუთვა.",

        home_blocks_title: "მარტივი შეკვეთა",
        home_blocks_text: "დაამატე კალათაში, შეავსე მონაცემები და გაგზავნე WhatsApp-ით.",
        home_blocks_link: "მიწოდება და გადახდა",

        home_auth_title: "ავთენტურობა და პროცესი",
        home_auth_text: "დეკანტი ხდება ორიგინალი ბოთლებიდან სუფთა და სტაბილური პროცესით.",
        home_auth_link: "ნახე მეტი",

        shop_title: "შოპი",
        shop_subtitle: "ორიგინალი ბრენდული სუნამოს დეკანტები.",
        shop_search_label: "ძებნა",
        shop_filter_brand: "ბრენდი",
        shop_filter_size: "ზომა",

        nav_shop: "შოპი",
        nav_how: "როგორ მუშაობს",
        nav_delivery: "მიწოდება და გადახდა",
        nav_auth: "ავთენტურობა და პროცესი",
        nav_faq: "FAQ",
        nav_cart: "კალათა",

        footer_about: "DalaParfum",
        footer_about_text: "ორიგინალი ბრენდული სუნამოს დეკანტები 3მლ/5მლ/10მლ.",
        footer_pages: "გვერდები",
        footer_social: "სოციალური",

        how_title: "როგორ მუშაობს",
        how_p1: "აირჩიე სუნამო, მონიშნე ზომა (3მლ / 5მლ / 10მლ) და დაამატე კალათაში.",
        how_p2: "გადადი ჩექაუთზე და შეავსე მონაცემები (სახელი, ტელეფონი, ქალაქი, მისამართი).",
        how_p3: "ჩექაუთის შემდეგ ავტომატურად გენერირდება WhatsApp შეტყობინება და აგზავნი შეკვეთას.",
        how_p4: "ვადასტურებთ ხელმისაწვდომობას და გიგზავნით გადახდის დეტალებს (TBC / BOG). შემდეგ ხდება მიწოდება მთელ საქართველოში.",

        dp_title: "მიწოდება და გადახდა",
        dp_delivery_title: "მიწოდება",
        dp_delivery_text: "მიწოდება ხდება მთელ საქართველოში. დრო და ფასი დამოკიდებულია ქალაქზე.",
        dp_payment_title: "გადახდა",
        dp_payment_text: "მხოლოდ საბანკო გადარიცხვა: TBC ან BOG. დეტალებს მიიღებ შეკვეთის დადასტურების შემდეგ.",
        dp_note: "გთხოვ, ჩექაუთზე ყურადღებით შეამოწმე ტელეფონი და მისამართი.",

        ap_title: "ავთენტურობა და პროცესი",
        ap_p1: "ვყიდით დეკანტებს ორიგინალი ბრენდული სუნამოებიდან. ზომები: 3მლ / 5მლ / 10მლ.",
        ap_p2: "ვიყენებთ სუფთა ხელსაწყოებს და ფრთხილ მოპყრობას ხარისხის სტაბილურობისთვის.",
        ap_p3: "შეფუთვა ხდება უსაფრთხოდ, რათა შემცირდეს გაჟონვის რისკი მიწოდებისას.",
        ap_disclaimer_title: "შენიშვნა",
        ap_disclaimer_text: "ფოტოები შეიძლება განსხვავდებოდეს მანამდე, სანამ ჩვენს ფოტოებს ავტვირთავთ. სურნელი არის ორიგინალი ბრენდი.",

        faq_title: "FAQ",
        faq_q1: "ეს სუნამოები ორიგინალია?",
        faq_a1: "დიახ, დეკანტი ხდება ორიგინალი ბრენდული სუნამოებიდან პატარა ბოთლებში.",
        faq_q2: "რა ზომებია ხელმისაწვდომი?",
        faq_a2: "3მლ, 5მლ და 10მლ.",
        faq_q3: "როგორ ხდება გადახდა?",
        faq_a3: "მხოლოდ საბანკო გადარიცხვა (TBC ან BOG) შეკვეთის დადასტურების შემდეგ WhatsApp-ით.",
        faq_q4: "ბრუნდება თუ არა პროდუქტი?",
        faq_a4: "ამ ეტაპზე დაბრუნება არ გვაქვს.",

        cart_title: "კალათა",
        cart_empty: "კალათა ცარიელია.",
        cart_go_shop: "შოპზე გადასვლა",
        cart_continue: "შოპის გაგრძელება",
        cart_checkout: "ჩექაუთი",
        cart_total: "ჯამი",
        cart_remove: "წაშლა",
        cart_each: "ერთეული",

        checkout_title: "ჩექაუთი",
        checkout_subtitle: "შეავსე მონაცემები და გაგზავნე შეკვეთა WhatsApp-ით.",
        checkout_fullname: "სახელი და გვარი",
        checkout_phone: "ტელეფონი",
        checkout_city: "ქალაქი",
        checkout_address: "მისამართი",
        checkout_send: "შეკვეთის გაგზავნა WhatsApp-ით",
        checkout_back: "კალათაში დაბრუნება",
        checkout_payment_note: "გადახდა: საბანკო გადარიცხვა (TBC / BOG). მიწოდება მთელ საქართველოში.",
        checkout_summary: "შეკვეთის მიმოხილვა",
        checkout_total: "ჯამი",
        checkout_cooldown_note: "WhatsApp ღილაკს აქვს შეზღუდვა სპამის თავიდან ასაცილებლად.",

        form_err_name: "გთხოვ, შეიყვანე სახელი და გვარი.",
        form_err_phone: "გთხოვ, შეიყვანე ტელეფონის ნომერი.",
        form_err_city: "გთხოვ, შეიყვანე ქალაქი.",
        form_err_address: "გთხოვ, შეიყვანე მისამართი.",
        toast_fix_form_title: "შეამოწმე ფორმა",
        toast_fix_form_text: "გთხოვ, შეავსე სავალდებულო ველები.",
        toast_wait_title: "მოიცადე",
        toast_opened_title: "WhatsApp გაიხსნა",
        toast_opened_text: "შეტყობინება მზადაა გასაგზავნად."

    }
};

export function getLang() {
    return read(STORAGE_KEYS.lang, CONFIG.defaultLang);
}

export function setLang(lang) {
    if (!CONFIG.supportedLangs.includes(lang)) return;
    write(STORAGE_KEYS.lang, lang);
    document.documentElement.lang = lang;
    applyI18n();
}

export function t(key) {
    const lang = getLang();
    return DICT[lang]?.[key] ?? DICT.en[key] ?? key;
}

export function applyI18n() {
    const lang = getLang();
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        el.textContent = t(key);
    });
}
