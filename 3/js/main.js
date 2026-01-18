// js/main.js

// 1) SETTINGS YOU SHOULD EDIT
const WHATSAPP_NUMBER_E164 = "+995XXXXXXXXX"; // Example: +9955XXXXXXXX
const DEFAULT_LANG = "ka"; // "ka" or "en"
const DEFAULT_THEME = "dark"; // "dark" or "light"
const RESERVE_HOURS = 6;

// Storage keys
const STORAGE = {
    lang: "dala_lang",
    theme: "dala_theme",
    cart: "dala_cart",
    customer: "dala_customer",
    lastOrder: "dala_last_order"
};

// Bank transfer placeholders (edit these)
const BANK_NAME = "TBC Bank";
const BANK_HOLDER = "DalaParfum";
const BANK_ACCOUNT = "GE00TB0000000000000000"; // IBAN / account
const BANK_NOTE = ""; // optional

// 2) TRANSLATIONS
const I18N = {
    ka: {
        nav_shop: "შოპი",
        nav_how: "როგორ მუშაობს",
        nav_delivery: "მიწოდება",
        nav_about: "შესახებ",
        nav_contact: "კონტაქტი",

        hero_title: "სრულიად ორიგინალური ბრენდული სუნამოები — მილილიტრებით",
        hero_subtitle: "გამოცადე პრემიუმ სუნამოები 3ml, 5ml და 10ml ფორმატებში. შეკვეთა WhatsApp-ით საქართველოში.",
        cta_shop: "შოპი",
        cta_how: "როგორ მუშაობს",

        trust_1: "100% ორიგინალური",
        trust_2: "სუფთა დეკანტირება",
        trust_3: "გადახდა მიწოდებისას / გადარიცხვა",
        hero_card_note: "Minimal luxury experience",

        how_title: "როგორ მუშაობს",
        how_subtitle: "სამი მარტივი ნაბიჯი — სწრაფი, მკაფიო, და კომფორტული.",
        how_1_title: "აირჩიე სუნამო",
        how_1_text: "აირჩიე მამაკაცის ან ქალის კატეგორიიდან.",
        how_2_title: "აირჩიე ზომა",
        how_2_text: "3ml, 5ml ან 10ml — ფასი ავტომატურად იცვლება.",
        how_3_title: "შეკვეთა WhatsApp-ით",
        how_3_text: "ერთი კლიკით გაიხსნება WhatsApp მზად შეტყობინებით.",

        delivery_title: "მიწოდება და გადახდა",
        delivery_subtitle: "მოკლე ინფორმაცია მიწოდებასა და გადახდაზე.",
        delivery_1_title: "მიწოდება მთელ საქართველოში",
        delivery_1_text: "მიწოდების ვადა: 1–3 დღე (ქალაქის მიხედვით).",
        delivery_2_title: "მიწოდების ფასი",
        delivery_2_text: "ფასი დასაზუსტებელია და განისაზღვრება ქალაქის მიხედვით.",
        delivery_3_title: "გადახდის მეთოდები",
        delivery_3_text: "გადახდა მიწოდებისას ან საბანკო გადარიცხვით (დანიშნულებაში მიუთითე შეკვეთის კოდი).",

        shop_title: "კოლექცია",
        shop_subtitle: "შერჩეული 7 სუნამო — მალე დაემატება მეტი.",
        filter_all: "All",
        filter_men: "Men",
        filter_women: "Women",

        about_title: "DalaParfum შესახებ",
        about_text: "DalaParfum გთავაზობს 100% ორიგინალურ ბრენდულ სუნამოებს დეკანტის ფორმატში — 3ml/5ml/10ml. იდეალურია გამოცდისთვის, მოგზაურობისთვის და ყოველდღიური გამოყენებისთვის.",

        contact_title: "კონტაქტი",
        contact_subtitle: "შეკვეთები — WhatsApp. სოციალური ქსელები — ქვემოთ.",
        whatsapp_label: "WhatsApp ნომერი",
        whatsapp_hint: "ჩაანაცვლე +995XXXXXXXXX შენი ნომრით (js/main.js-ში).",
        whatsapp_cta: "მიწერე WhatsApp-ზე",

        size_label: "ზომა",
        price_label: "ფასი",
        order_whatsapp: "შეკვეთა WhatsApp-ით",
        close_btn: "დახურვა",

        fineprint: "მიწოდება საქართველოში. გადახდა: მიწოდებისას ან საბანკო გადარიცხვით.",

        view_details: "დეტალები",
        order: "შეკვეთა",
        add_to_cart: "კალათაში",
        order: "შეკვეთა",
        order_whatsapp: "შეკვეთა WhatsApp-ით",
        fineprint: "მიწოდება საქართველოში. გადახდა: მიწოდებისას ან საბანკო გადარიცხვით.",

        cart_btn: "კალათა",
        cart_title: "კალათა",
        cart_items: "პროდუქტი",
        cart_empty: "კალათა ცარიელია.",
        subtotal: "ჯამი",
        from_price: "დან",
        delivery_fee: "მიწოდება",
        delivery_tbd: "დასაზუსტებელია (ქალაქის მიხედვით)",
        clear_cart: "გასუფთავება",
        checkout: "გაგრძელება",
        cart_note: "მიწოდება საქართველოს მასშტაბით. მიწოდების ფასი დადასტურდება შეკვეთის შემდეგ.",
        remove: "წაშლა",
        checkout_kicker: "Checkout",
        checkout_title: "თქვენი მონაცემები",
        checkout_subtitle: "შეიქმნება შეკვეთის კოდი და გაიგზავნება WhatsApp-ზე.",
        full_name: "სახელი და გვარი",
        phone: "ტელეფონი",
        city: "ქალაქი",
        address: "მისამართი",
        order_total: "ჯამი",
        delivery_tbd_note: "მიწოდების ფასი დადასტურდება ქალაქის მიხედვით შეკვეთის შემდეგ.",
        place_order: "შეკვეთის გაგზავნა WhatsApp-ით",
        reserve_note: `შეკვეთას ვინახავთ ${RESERVE_HOURS} საათით გადახდის დადასტურებისთვის (გადარიცხვა/COD).`,

        toast_added: "დაემატა კალათაში",
        toast_removed: "წაიშალა კალათიდან",
        toast_cart_empty: "კალათა ცარიელია",

        nav_delivery: "მიწოდება",
        nav_faq: "FAQ",
        delivery_title: "მიწოდება და გადახდა",
        delivery_subtitle: "მიწოდება საქართველოს მასშტაბით. გადახდა — მიწოდებისას ან საბანკო გადარიცხვით.",
        delivery_1_title: "მიწოდება",
        delivery_1_text: "თბილისი და რეგიონები — საშუალოდ 1–3 დღე (ქალაქის მიხედვით).",
        delivery_2_title: "მიწოდების ფასი",
        delivery_2_text: "მიწოდების ფასი დასაზუსტებელია და დამოკიდებულია ქალაქზე.",
        delivery_3_title: "გადახდა",
        delivery_3_text: "გადახდა შესაძლებელია მიწოდებისას (COD) ან საბანკო გადარიცხვით.",
        trust_title: "ავთენტურობა და პროცესი",
        trust_subtitle: "მინიმალური, სუფთა და გამჭვირვალე პროცესი — როგორც უნდა იყოს პრემიუმ სუნამოზე.",
        trust_1_title: "100% ორიგინალი",
        trust_1_text: "ვყიდით მხოლოდ ორიგინალურ ბრენდულ სუნამოებს. არაფერია “ინსპირირებული” ან “კლონი”.",
        trust_2_title: "სუფთა დეკანტირება",
        trust_2_text: "დეკანტირება ხდება სუფთა გარემოში, ისე რომ არ შეიცვალოს არომატი და ხარისხი.",
        trust_3_title: "კომფორტული ზომები",
        trust_3_text: "3ml, 5ml და 10ml — იდეალურია ტესტისთვის, მოგზაურობისთვის და ყოველდღიური ჩანთისთვის.",
        faq_title: "FAQ",
        faq_subtitle: "ხშირად დასმული კითხვები — მოკლედ და გასაგებად.",
        faq_q1: "რა არის “დეკანტი”?",
        faq_a1: "დეკანტი არის ორიგინალური სუნამოს მცირე მოცულობა (3/5/10ml), რომელიც გადაისხმება პატარა ფლაკონში ტესტისა და მოხმარების კომფორტისთვის.",
        faq_q2: "რამდენ ხანს მეყოფა 3ml/5ml/10ml?",
        faq_a2: "ეს დამოკიდებულია რამდენჯერ იხმარ. საშუალოდ: 3ml ≈ 30–40 შესხურება, 5ml ≈ 50–70, 10ml ≈ 100–140.",
        faq_q3: "სუნამოები ნამდვილად ორიგინალია?",
        faq_a3: "დიახ. DalaParfum ყიდის მხოლოდ ორიგინალურ ბრენდულ სუნამოებს. თუ გჭირდება, შეგვიძლია მოგაწოდოთ დამატებითი ფოტო/ინფორმაცია.",
        faq_q4: "როგორ ვიხდი?",
        faq_a4: "შეგიძლია გადაიხადო მიწოდებისას (COD) ან საბანკო გადარიცხვით. გადარიცხვისას დანიშნულებაში მიუთითე შეკვეთის კოდი.",
        faq_q5: "მიწოდება როგორ მუშაობს?",
        faq_a5: "მიწოდება არის საქართველოს მასშტაბით. დრო საშუალოდ 1–3 დღეა ქალაქის მიხედვით. მიწოდების ფასი დადასტურდება შეკვეთის შემდეგ.",
        fineprint: "მიწოდება საქართველოში. გადახდა: მიწოდებისას ან საბანკო გადარიცხვით.",
        order_whatsapp: "შეკვეთა WhatsApp-ით",

        search_placeholder: "ძებნა (მაგ: Dior, Sauvage)…",
        sort_default: "ნაგულისხმევი",
        sort_price_asc: "ფასი: დაბალი → მაღალი",
        sort_price_desc: "ფასი: მაღალი → დაბალი",
        no_results: "შედეგი ვერ მოიძებნა. სცადე სხვა ძებნა.",
        confirm_kicker: "შეკვეთა შეიქმნა",
        confirm_title: "შეკვეთა მზად არის",
        confirm_subtitle: "გააგზავნე შეკვეთა WhatsApp-ზე და გადარიცხვაში დანიშნულებაში მიუთითე Order ID.",
        confirm_order_id: "Order ID",
        confirm_order_id_hint: "ეს კოდი მიუთითე გადარიცხვის დანიშნულებაში.",
        confirm_amount: "ჯამი (მიწოდების გარეშე)",
        confirm_delivery_note: "მიწოდების ფასი დადასტურდება ქალაქის მიხედვით შეკვეთის შემდეგ.",
        delivery_eta: "მიწოდების ვადა დამოკიდებულია ქალაქზე.",
        next_steps_title: "შემდეგი ნაბიჯები",
        next_steps_1: "მიწოდების ფასს დაგიდასტურებთ ქალაქის მიხედვით WhatsApp-ში.",
        next_steps_2: "თუ იხდით გადარიცხვით, დანიშნულებაში მიუთითეთ შეკვეთის კოდი (Order ID).",
        next_steps_3: "გადახდის დადასტურების შემდეგ ვაგზავნით შეკვეთას.",

        confirm_bank: "საბანკო გადარიცხვის დეტალები",
        confirm_bank_hint: "შეცვალე დეტალები js/main.js-ში.",
        confirm_send_whatsapp: "შეკვეთის გაგზავნა WhatsApp-ით",
        confirm_footer_note: "თუ გადარიცხვას აირჩევ, დანიშნულებაში აუცილებლად მიუთითე Order ID.",
        copy: "კოპირება",
        copied: "დაკოპირდა"
    },

    en: {
        nav_shop: "Shop",
        nav_how: "How it works",
        nav_delivery: "Delivery",
        nav_about: "About",
        nav_contact: "Contact",

        hero_title: "Original Designer Fragrances — By the Milliliter",
        hero_subtitle: "Try premium perfumes in 3ml, 5ml, and 10ml sizes. Order via WhatsApp in Georgia.",
        cta_shop: "Shop now",
        cta_how: "How it works",

        trust_1: "100% original",
        trust_2: "Clean decanting",
        trust_3: "Cash on delivery / Bank transfer",
        hero_card_note: "Minimal luxury experience",

        how_title: "How it works",
        how_subtitle: "Three simple steps — fast, clear, convenient.",
        how_1_title: "Choose a fragrance",
        how_1_text: "Select from Men or Women.",
        how_2_title: "Pick a size",
        how_2_text: "3ml, 5ml, or 10ml — price updates automatically.",
        how_3_title: "Order via WhatsApp",
        how_3_text: "One click opens WhatsApp with a ready message.",

        delivery_title: "Delivery & Payment",
        delivery_subtitle: "Short information about delivery and payment.",
        delivery_1_title: "Delivery across Georgia",
        delivery_1_text: "Estimated time: 1–3 days (depends on city).",
        delivery_2_title: "Delivery fee",
        delivery_2_text: "Fee is confirmed after you place the order (depends on city).",
        delivery_3_title: "Payment methods",
        delivery_3_text: "Cash on delivery or bank transfer (use the order ID as transfer reference).",

        shop_title: "Collection",
        shop_subtitle: "Curated 7 fragrances — more coming soon.",
        filter_all: "All",
        filter_men: "Men",
        filter_women: "Women",

        about_title: "About DalaParfum",
        about_text: "DalaParfum offers 100% original branded fragrances in decant sizes — 3ml/5ml/10ml. Perfect for testing, travel, and everyday use.",

        contact_title: "Contact",
        contact_subtitle: "Orders via WhatsApp. Social links below.",
        whatsapp_label: "WhatsApp number",
        whatsapp_hint: "Replace +995XXXXXXXXX with your number (in js/main.js).",
        whatsapp_cta: "Message on WhatsApp",

        size_label: "Size",
        price_label: "Price",
        order_whatsapp: "Order via WhatsApp",
        close_btn: "Close",

        fineprint: "Delivery in Georgia. Payment: COD or bank transfer.",

        view_details: "Details",
        order: "Order",
        add_to_cart: "Add to cart",
        order: "Order",
        order_whatsapp: "Order via WhatsApp",
        fineprint: "Delivery in Georgia. Payment: COD or bank transfer.",

        cart_btn: "Cart",
        cart_title: "Cart",
        cart_items: "items",
        cart_empty: "Your cart is empty.",
        subtotal: "Subtotal",
        from_price: "From",
        delivery_fee: "Delivery",
        delivery_tbd: "Confirmed by city",
        clear_cart: "Clear",
        checkout: "Checkout",
        cart_note: "Delivery across Georgia. Delivery fee is confirmed after you send the order.",
        remove: "Remove",
        checkout_kicker: "Checkout",
        checkout_title: "Your details",
        checkout_subtitle: "We will create an order ID and send it to WhatsApp.",
        full_name: "Full name",
        phone: "Phone",
        city: "City",
        address: "Address",
        order_total: "Order total",
        delivery_tbd_note: "Delivery fee is confirmed by city after you place the order.",
        place_order: "Place order via WhatsApp",
        reserve_note: `We reserve the order for ${RESERVE_HOURS} hours for payment confirmation (bank transfer/COD).`,

        toast_added: "Added to cart",
        toast_removed: "Removed from cart",
        toast_cart_empty: "Cart is empty",

        // Product details (modal)
        details_title: "Details",
        accords: "Accords",
        notes: "Notes",
        top_notes: "Top",
        heart_notes: "Heart",
        base_notes: "Base",
        longevity: "Longevity",
        sillage: "Sillage",
        vibe: "Vibe",

        nav_delivery: "Delivery",
        nav_faq: "FAQ",
        delivery_title: "Delivery & Payment",
        delivery_subtitle: "Delivery across Georgia. Payment by cash on delivery or bank transfer.",
        delivery_1_title: "Delivery time",
        delivery_1_text: "Tbilisi & regions — typically 1–3 days (depends on city).",
        delivery_2_title: "Delivery fee",
        delivery_2_text: "Delivery fee is confirmed based on your city.",
        delivery_3_title: "Payment",
        delivery_3_text: "Pay by cash on delivery or bank transfer.",
        trust_title: "Authenticity & Process",
        trust_subtitle: "Minimal, clean, transparent — the right way to handle premium fragrance decants.",
        trust_1_title: "100% original",
        trust_1_text: "We sell only original branded perfumes. No inspired/clones.",
        trust_2_title: "Clean decanting",
        trust_2_text: "Decanting is done carefully in a clean process to protect scent quality.",
        trust_3_title: "Convenient sizes",
        trust_3_text: "3ml, 5ml, 10ml — perfect for testing, travel, and daily carry.",
        faq_title: "FAQ",
        faq_subtitle: "Common questions — short and clear.",
        faq_q1: "What is a decant?",
        faq_a1: "A decant is a small amount of an original perfume (3/5/10ml) transferred into a smaller bottle for convenient testing and use.",
        faq_q2: "How long do 3ml/5ml/10ml last?",
        faq_a2: "Depends on usage. Roughly: 3ml ≈ 30–40 sprays, 5ml ≈ 50–70, 10ml ≈ 100–140.",
        faq_q3: "Are the perfumes original?",
        faq_a3: "Yes. DalaParfum sells only original branded perfumes. We can share extra photos/info if needed.",
        faq_q4: "How do I pay?",
        faq_a4: "Cash on delivery or bank transfer. For transfers, put the order ID in the purpose/reference.",
        faq_q5: "How does delivery work?",
        faq_a5: "Delivery across Georgia. Typical time is 1–3 days depending on city. Delivery fee is confirmed after ordering.",
        fineprint: "Delivery in Georgia. Payment: COD or bank transfer.",
        order_whatsapp: "Order via WhatsApp",

        search_placeholder: "Search (e.g., Dior, Sauvage)…",
        sort_default: "Default",
        sort_price_asc: "Price: Low → High",
        sort_price_desc: "Price: High → Low",
        no_results: "No results found. Try a different search.",
        confirm_kicker: "Order created",
        confirm_title: "Your order is ready",
        confirm_subtitle: "Send the order to WhatsApp and use the Order ID in the transfer reference.",
        confirm_order_id: "Order ID",
        confirm_order_id_hint: "Use this code in the transfer purpose/reference.",
        confirm_amount: "Subtotal (excl. delivery)",
        confirm_delivery_note: "Delivery fee is confirmed by city after you send the order.",
        delivery_eta: "Delivery time depends on city.",
        next_steps_title: "Next steps",
        next_steps_1: "We confirm the delivery fee based on your city via WhatsApp.",
        next_steps_2: "If paying by transfer, include the Order ID in the transfer reference.",
        next_steps_3: "After payment confirmation, we ship your order.",

        confirm_bank: "Bank transfer details",
        confirm_bank_hint: "Replace these details in js/main.js.",
        confirm_send_whatsapp: "Send order via WhatsApp",
        confirm_footer_note: "If you choose bank transfer, include the Order ID in the transfer reference.",
        copy: "Copy",
        copied: "Copied"
    }
};

// ----- State -----
const state = {
    lang: localStorage.getItem("dala_lang") || DEFAULT_LANG,
    theme: localStorage.getItem("dala_theme") || DEFAULT_THEME,
    filter: "all",

    searchQuery: "",
    sortMode: "default",

    activeProduct: null,
    activeSize: "5",

    cart: loadCart()
};

// ----- Helpers -----
function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) ? I18N[state.lang][key] : key;
}

function updateCartBadges() {
    const count = cartCount();
    const badge = document.getElementById("cartCount");
    const countEl = document.getElementById("cartItemsCount");
    if (badge) badge.textContent = String(count);
    if (countEl) countEl.textContent = String(count);
}

function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        el.textContent = t(key);
    });


    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        el.setAttribute("placeholder", t(key));
    });
}

function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("dala_theme", theme);
    document.getElementById("themePill").textContent = theme === "dark" ? "Dark" : "Light";
}

function setLang(lang) {
    state.lang = lang;
    localStorage.setItem("dala_lang", lang);
    document.getElementById("langPill").textContent = lang.toUpperCase();
    applyI18n();
    renderProducts();
    renderCart();
    updateCheckoutTotal();
}

function genderLabel(g) {
    if (state.lang === "ka") return g === "men" ? "მამაკაცი" : "ქალი";
    return g === "men" ? "Men" : "Women";
}

function waDigits() {
    return WHATSAPP_NUMBER_E164.replace(/[^\d]/g, "");
}

function whatsappLink(text) {
    return `https://wa.me/${waDigits()}?text=${encodeURIComponent(text)}`;
}

function currency(n) {
    return String(Math.round(Number(n) || 0));
}

function nowOrderId() {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const mi = String(d.getMinutes()).padStart(2, "0");
    const rand = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
    return `DP-${yyyy}${mm}${dd}-${hh}${mi}-${rand}`;
}

function genderLabel(g) {
    if (state.lang === "ka") return g === "men" ? "მამაკაცი" : "ქალი";
    return g === "men" ? "Men" : "Women";
}

// ----- Toast -----
let toastTimer = null;

function showToast(message) {
    let el = document.getElementById("toast");
    if (!el) {
        el = document.createElement("div");
        el.id = "toast";
        el.className = "toast";
        el.setAttribute("role", "status");
        el.setAttribute("aria-live", "polite");
        document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-show");

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2200);
}

// ----- i18n application -----
function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        el.textContent = t(key);
    });
}

// ----- Theme / language -----
function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE.theme, theme);
    const pill = document.getElementById("themePill");
    if (pill) pill.textContent = theme === "dark" ? "Dark" : "Light";
}

function setLang(lang) {
    state.lang = lang;
    localStorage.setItem(STORAGE.lang, lang);
    const pill = document.getElementById("langPill");
    if (pill) pill.textContent = lang.toUpperCase();

    applyI18n();
    updateMainWhatsAppLink();
    renderProducts();
    renderCart();
    updateCheckoutTotal();
}

// ----- WhatsApp main link -----
function updateMainWhatsAppLink() {
    const mainWa = document.getElementById("waMainBtn");
    if (!mainWa) return;
    const mainText = state.lang === "ka" ?
        "გამარჯობა! შეკვეთასთან დაკავშირებით მინდა კითხვა." :
        "Hello! I have a question about ordering.";
    mainWa.href = whatsappLink(mainText);
}

// ----- Products -----
function allProducts() {
    return window.DALA_PRODUCTS || [];
}

function findProduct(id) {
    return allProducts().find(p => p.id === id);
}

function filteredProducts() {
    const all = allProducts();
    if (state.filter === "all") return all;
    return all.filter(p => p.gender === state.filter);
}

function renderProducts() {
    const grid = document.getElementById("productsGrid");
    let items = filteredProducts();

    // Search
    const q = (state.searchQuery || "").trim().toLowerCase();
    if (q) {
        items = items.filter(p => (`${p.brand} ${p.name}`).toLowerCase().includes(q));
    }

    // Sort by minimum available price (3ml/5ml/10ml)
    const minPrice = (p) => Math.min(...Object.values(p.prices).map(Number));
    if (state.sortMode === "price_asc") {
        items.sort((a, b) => minPrice(a) - minPrice(b));
    } else if (state.sortMode === "price_desc") {
        items.sort((a, b) => minPrice(b) - minPrice(a));
    }

    // Empty state
    if (!items.length) {
        grid.innerHTML = `<div class="muted" style="padding:12px 0;">${t("no_results")}</div>`;
        return;
    }

    grid.innerHTML = items
        .map(p => {
            const fromPrice = minPrice(p);
            const fromLabel = state.lang === "ka" ? "დან" : "From";
            return `
      <article class="product" data-id="${p.id}">
        <img class="product__img" src="${p.image}" alt="${p.brand} ${p.name}" loading="lazy" />
        <div>
          <h3 class="product__title">${p.brand} ${p.name}</h3>
          <div class="product__meta">
            <span class="tag">${genderLabel(p.gender)}</span>
            <span class="tag">${fromLabel} ${fromPrice} GEL</span>
            <span class="tag">3ml • 5ml • 10ml</span>
          </div>
          <div class="product__actions">
            <button class="btn btn--secondary" type="button" data-action="details" data-id="${p.id}">
              ${t("view_details")}
            </button>
            <button class="btn btn--secondary" type="button" data-action="add" data-id="${p.id}">
              ${t("add_to_cart")}
            </button>
            <button class="btn btn--primary" type="button" data-action="quickOrder" data-id="${p.id}">
              ${t("order")}
            </button>
          </div>
        </div>
      </article>
    `;
        })
        .join("");

    // attach events
    grid.querySelectorAll("[data-action='details']").forEach(btn => {
        btn.addEventListener("click", () => openProductModal(btn.dataset.id));
    });

    grid.querySelectorAll("[data-action='add']").forEach(btn => {
        btn.addEventListener("click", () => {
            const p = findProduct(btn.dataset.id);
            if (!p) return;
            // default add: 5ml x1
            addToCart(p.id, "5", 1);
            openCart(true);
            showToast(`${p.brand} ${p.name} — ${t("toast_added")}`);
            updateCartBadges();
        });
    });

    grid.querySelectorAll("[data-action='quickOrder']").forEach(btn => {
        btn.addEventListener("click", () => {
            const p = findProduct(btn.dataset.id);
            if (!p) return;
            const size = "5";
            const price = p.prices[size];
            const text =
                state.lang === "ka" ?
                `გამარჯობა! მინდა შეკვეთა:\nსუნამო: ${p.brand} ${p.name}\nზომა: ${size}ml\nფასი: ${price} GEL` :
                `Hello! I'd like to order:\nPerfume: ${p.brand} ${p.name}\nSize: ${size}ml\nPrice: ${price} GEL`;
            window.open(whatsappLink(text), "_blank", "noopener");
        });
    });
}

// ----- Product Modal (existing modal, upgraded with Add to cart) -----
function openProductModal(productId) {
    const p = findProduct(productId);
    if (!p) return;

    state.activeProduct = p;
    state.activeSize = "5";

    document.getElementById("modalImage").src = p.image;
    document.getElementById("modalImage").alt = `${p.brand} ${p.name}`;
    document.getElementById("modalGender").textContent = genderLabel(p.gender);
    document.getElementById("modalTitle").textContent = `${p.brand} ${p.name}`;
    document.getElementById("modalBrand").textContent = p.brand;

    // Size buttons
    const sizeRow = document.getElementById("sizeRow");
    sizeRow.innerHTML = ["3", "5", "10"].map(s => {
        const active = s === state.activeSize ? "is-active" : "";
        return `<button class="sizeBtn ${active}" type="button" data-size="${s}">${s}ml</button>`;
    }).join("");

    sizeRow.querySelectorAll(".sizeBtn").forEach(btn => {
        btn.addEventListener("click", () => {
            state.activeSize = btn.dataset.size;
            sizeRow.querySelectorAll(".sizeBtn").forEach(b => b.classList.toggle("is-active", b.dataset.size === state.activeSize));
            updateProductModalPriceAndLink();
        });
    });

    // Inject an "Add to cart" button next to WhatsApp order (without changing HTML file)
    const actions = document.querySelector("#productModal .modal__actions");
    let addBtn = document.getElementById("modalAddToCart");
    if (!addBtn) {
        addBtn = document.createElement("button");
        addBtn.className = "btn btn--secondary";
        addBtn.type = "button";
        addBtn.id = "modalAddToCart";
        actions.insertBefore(addBtn, actions.children[1] || null);
    }
    addBtn.textContent = t("add_to_cart");
    addBtn.onclick = () => {
        addToCart(p.id, state.activeSize, 1);
        showToast(`${p.brand} ${p.name} — ${t("toast_added")}`);
        setProductModalOpen(false);
        openCart(true);
        updateCartBadges();
    };

    updateProductModalPriceAndLink();

    // Render "notes / accords / longevity" if provided
    renderProductDetailsInModal(p);
    setProductModalOpen(true);
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function chipsHtml(items) {
    if (!items || !items.length) return "";
    return items.map(x => `<span class="chip">${escapeHtml(x)}</span>`).join("");
}

function renderProductDetailsInModal(product) {
    const info = document.querySelector("#productModal .modal__info");
    if (!info) return;

    let wrap = document.getElementById("modalDetails");
    if (!wrap) {
        wrap = document.createElement("div");
        wrap.id = "modalDetails";
        wrap.className = "modal__block modal__details";

        // Insert after the price block (before actions)
        const blocks = info.querySelectorAll(".modal__block");
        const priceBlock = blocks[1]; // size block = 0, price block = 1
        if (priceBlock && priceBlock.nextSibling) {
            info.insertBefore(wrap, priceBlock.nextSibling);
        } else {
            info.appendChild(wrap);
        }
    }

    const d = product && product.details ? product.details : null;
    if (!d) {
        wrap.innerHTML = "";
        wrap.style.display = "none";
        return;
    }
    wrap.style.display = "block";

    const vibeText = d.vibe ? (d.vibe[state.lang] || d.vibe.en || "") : "";

    wrap.innerHTML = `
    <div class="label">${escapeHtml(t("details_title"))}</div>
    <div class="detailsGrid">
      <div class="detailsCard">
        <div class="detailsLabel">${escapeHtml(t("accords"))}</div>
        <div class="chips">${chipsHtml(d.accords || [])}</div>
      </div>

      <div class="detailsCard">
        <div class="detailsLabel">${escapeHtml(t("notes"))}</div>
        <div class="noteBlock">
          <div class="noteLabel">${escapeHtml(t("top_notes"))}</div>
          <div class="chips">${chipsHtml(d.notes?.top || [])}</div>
        </div>
        <div class="noteBlock">
          <div class="noteLabel">${escapeHtml(t("heart_notes"))}</div>
          <div class="chips">${chipsHtml(d.notes?.heart || [])}</div>
        </div>
        <div class="noteBlock">
          <div class="noteLabel">${escapeHtml(t("base_notes"))}</div>
          <div class="chips">${chipsHtml(d.notes?.base || [])}</div>
        </div>
      </div>

      <div class="detailsCard detailsCard--row">
        <div class="metric">
          <div class="detailsLabel">${escapeHtml(t("longevity"))}</div>
          <div class="metricValue">${escapeHtml(d.longevity || "—")}</div>
        </div>
        <div class="metric">
          <div class="detailsLabel">${escapeHtml(t("sillage"))}</div>
          <div class="metricValue">${escapeHtml(d.sillage || "—")}</div>
        </div>
      </div>

      ${vibeText ? `
        <div class="detailsCard">
          <div class="detailsLabel">${escapeHtml(t("vibe"))}</div>
          <div class="muted">${escapeHtml(vibeText)}</div>
        </div>
      ` : ""}
    </div>
  `;
}

function updateProductModalPriceAndLink() {
    const p = state.activeProduct;
    if (!p) return;
    const price = p.prices[state.activeSize];
    document.getElementById("modalPrice").textContent = currency(price);

    const waBtn = document.getElementById("waOrderBtn");
    const text = state.lang === "ka" ?
        `გამარჯობა! მინდა შეკვეთა:\nსუნამო: ${p.brand} ${p.name}\nზომა: ${state.activeSize}ml\nფასი: ${price} GEL` :
        `Hello! I'd like to order:\nPerfume: ${p.brand} ${p.name}\nSize: ${state.activeSize}ml\nPrice: ${price} GEL`;
    waBtn.href = whatsappLink(text);
}

function setProductModalOpen(isOpen) {
    const modal = document.getElementById("productModal");
    modal.classList.toggle("is-open", isOpen);
    modal.setAttribute("aria-hidden", isOpen ? "false" : "true");
    if (!isOpen) state.activeProduct = null;
}

// ----- Cart -----
function loadCart() {
    try {
        const raw = localStorage.getItem("dala_cart");
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function saveCart() {
    localStorage.setItem("dala_cart", JSON.stringify(state.cart));
}

function cartKey(productId, size) {
    return `${productId}__${size}`;
}

function addToCart(productId, size, qty) {
    const p = findProduct(productId);
    if (!p) return;

    const key = cartKey(productId, size);
    const existing = state.cart.find(i => i.key === key);
    if (existing) existing.qty += qty;
    else state.cart.push({
        key,
        productId,
        size,
        qty
    });

    saveCart();
    renderCart();
}

function removeFromCart(key) {
    state.cart = state.cart.filter(i => i.key !== key);
    saveCart();
    renderCart();
    updateCartBadges();
    showToast(t("toast_removed"));
}

function updateQty(key, delta) {
    const item = state.cart.find(i => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        state.cart = state.cart.filter(i => i.key !== key);
        removeFromCart(key);
        return;
    }
    saveCart();
    renderCart();
    updateCartBadges();
}

function clearCart() {
    state.cart = [];
    saveCart();
    renderCart();
    updateCartBadges();
}

function cartCount() {
    return state.cart.reduce((sum, i) => sum + (i.qty || 0), 0);
}

function cartSubtotal() {
    let sum = 0;
    for (const i of state.cart) {
        const p = findProduct(i.productId);
        if (!p) continue;
        const price = p.prices[i.size];
        sum += (Number(price) || 0) * (Number(i.qty) || 0);
    }
    return sum;
}

function renderCart() {
    const count = cartCount();
    document.getElementById("cartCount").textContent = String(count);
    document.getElementById("cartItemsCount").textContent = String(count);

    const itemsWrap = document.getElementById("cartItems");
    if (!state.cart.length) {
        itemsWrap.innerHTML = `<div class="muted">${state.lang === "ka" ? "კალათა ცარიელია." : "Your cart is empty."}</div>`;
    } else {
        itemsWrap.innerHTML = state.cart.map(i => {
            const p = findProduct(i.productId);
            if (!p) return "";
            const unit = p.prices[i.size];
            const line = (Number(unit) || 0) * (Number(i.qty) || 0);

            return `
        <div class="cartItem">
          <img class="cartItem__img" src="${p.image}" alt="${p.brand} ${p.name}" />
          <div>
            <p class="cartItem__title">${p.brand} ${p.name}</p>
            <div class="cartItem__meta">
              <span class="tag">${i.size}ml</span>
              <span class="tag">${currency(unit)} GEL</span>
              <span class="tag">${genderLabel(p.gender)}</span>
            </div>
            <div class="qtyRow">
              <button class="qtyBtn" type="button" data-qty="-1" data-key="${i.key}">−</button>
              <div class="qtyVal">${i.qty}</div>
              <button class="qtyBtn" type="button" data-qty="+1" data-key="${i.key}">+</button>
              <div class="muted" style="margin-left:auto;">${currency(line)} GEL</div>
            </div>
          </div>
        </div>
      `;
        }).join("");

        itemsWrap.querySelectorAll(".qtyBtn").forEach(btn => {
            btn.addEventListener("click", () => {
                const delta = btn.dataset.qty === "+1" ? 1 : -1;
                updateQty(btn.dataset.key, delta);
            });
        });
    }

    document.getElementById("cartSubtotal").textContent = currency(cartSubtotal());
    updateCheckoutTotal();
}

function openCart(isOpen) {
    const drawer = document.getElementById("cartDrawer");
    drawer.classList.toggle("is-open", isOpen);
    drawer.setAttribute("aria-hidden", isOpen ? "false" : "true");
}

function openCheckout(isOpen) {
    const modal = document.getElementById("checkoutModal");
    modal.classList.toggle("is-open", isOpen);
    modal.setAttribute("aria-hidden", isOpen ? "false" : "true");
}


function openConfirm(isOpen) {
    const modal = document.getElementById("confirmModal");
    if (!modal) return;
    modal.classList.toggle("is-open", isOpen);
    modal.setAttribute("aria-hidden", isOpen ? "false" : "true");
}

function bankDetailsForDisplay() {
    const lines = [];
    lines.push(`${t("confirm_bank")}:`);
    lines.push(`${state.lang === "ka" ? "ბანკი" : "Bank"}: ${BANK_NAME}`);
    lines.push(`${state.lang === "ka" ? "მიმღები" : "Recipient"}: ${BANK_HOLDER}`);
    lines.push(`${state.lang === "ka" ? "ანგარიში/IBAN" : "Account/IBAN"}: ${BANK_ACCOUNT}`);
    if (BANK_NOTE && BANK_NOTE.trim()) {
        lines.push(`${state.lang === "ka" ? "შენიშვნა" : "Note"}: ${BANK_NOTE}`);
    }
    return lines.join("\n");
}

function populateConfirm(order, waMessage) {
    document.getElementById("confirmOrderId").textContent = order.orderId;
    document.getElementById("confirmSubtotal").textContent = currency(order.subtotal);

    const bankEl = document.getElementById("bankDetailsText");
    if (bankEl) bankEl.textContent = bankDetailsForDisplay();

    const waBtn = document.getElementById("confirmWhatsAppBtn");
    if (waBtn) waBtn.href = whatsappLink(waMessage);
}


// ----- Checkout -----
function updateCheckoutTotal() {
    const el = document.getElementById("checkoutTotal");
    if (el) el.textContent = currency(cartSubtotal());
}

function buildOrderWhatsAppMessage(order) {
    const lines = [];
    if (state.lang === "ka") {
        lines.push(`შეკვეთა: ${order.orderId}`);
        lines.push(`რეზერვი: ${RESERVE_HOURS} საათი`);
        lines.push("");
        lines.push("მომხმარებელი:");
        lines.push(`• სახელი/გვარი: ${order.fullName}`);
        lines.push(`• ტელ: ${order.phone}`);
        lines.push(`• ქალაქი: ${order.city}`);
        lines.push(`• მისამართი: ${order.address}`);
        lines.push("");
        lines.push("პროდუქტები:");
    } else {
        lines.push(`Order: ${order.orderId}`);
        lines.push(`Reserve: ${RESERVE_HOURS} hours`);
        lines.push("");
        lines.push("Customer:");
        lines.push(`• Name: ${order.fullName}`);
        lines.push(`• Phone: ${order.phone}`);
        lines.push(`• City: ${order.city}`);
        lines.push(`• Address: ${order.address}`);
        lines.push("");
        lines.push("Items:");
    }

    for (const it of order.items) {
        lines.push(`• ${it.title} — ${it.size}ml ×${it.qty} = ${currency(it.lineTotal)} GEL`);
    }

    lines.push("");
    lines.push(`${state.lang === "ka" ? "ჯამი" : "Subtotal"}: ${currency(order.subtotal)} GEL`);
    lines.push(`${state.lang === "ka" ? "მიწოდება" : "Delivery"}: ${state.lang === "ka" ? "დადასტურდება ქალაქის მიხედვით" : "Confirmed by city"}`);
    lines.push(`${state.lang === "ka" ? "მიწოდების ვადა" : "Delivery time"}: ${state.lang === "ka" ? "დამოკიდებულია ქალაქზე" : "Depends on city"}`);
    lines.push(`${state.lang === "ka" ? "სულ" : "Total"}: ${currency(order.subtotal)} GEL (+ delivery)`);
    lines.push("");

    if (state.lang === "ka") {
        lines.push("გთხოვთ, გადარიცხვაში დანიშნულებაში მიუთითეთ შეკვეთის კოდი:");
        lines.push(order.orderId);
    } else {
        lines.push("Please put this order ID in the transfer purpose/reference:");
        lines.push(order.orderId);
    }

    return lines.join("\n");
}

function placeOrder(formData) {
    if (!state.cart.length) return;

    const items = state.cart.map(i => {
        const p = findProduct(i.productId);
        const unit = p.prices[i.size];
        return {
            productId: i.productId,
            title: `${p.brand} ${p.name}`,
            size: i.size,
            qty: i.qty,
            unitPrice: unit,
            lineTotal: (Number(unit) || 0) * (Number(i.qty) || 0)
        };
    });

    const subtotal = cartSubtotal();
    const order = {
        orderId: nowOrderId(),
        createdAt: new Date().toISOString(),
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        city: formData.city.trim(),
        address: formData.address.trim(),
        items,
        subtotal
    };

    // Persist last order and customer (for convenience)
    localStorage.setItem("dala_last_order", JSON.stringify(order));
    localStorage.setItem("dala_customer", JSON.stringify({
        fullName: order.fullName,
        phone: order.phone,
        city: order.city,
        address: order.address
    }));

    const msg = buildOrderWhatsAppMessage(order);

    // Show confirmation + provide WhatsApp CTA
    populateConfirm(order, msg);
    openConfirm(true);

    // Open WhatsApp in a new tab (user can send immediately)
    window.open(whatsappLink(msg), "_blank", "noopener");

    // Clear cart after sending
    clearCart();
    openCheckout(false);
    openCart(false);
}

// ----- Init / UI Wiring -----
function init() {
    // year
    document.getElementById("year").textContent = String(new Date().getFullYear());

    // WhatsApp contact section
    document.getElementById("waNumberText").textContent = WHATSAPP_NUMBER_E164;
    const mainWa = document.getElementById("waMainBtn");
    const mainText = state.lang === "ka" ?
        "გამარჯობა! შეკვეთასთან დაკავშირებით მინდა კითხვა." :
        "Hello! I have a question about ordering.";
    mainWa.href = whatsappLink(mainText);

    // apply theme/lang
    setTheme(state.theme);
    setLang(state.lang);

    // toggles
    document.getElementById("themeToggle").addEventListener("click", () => {
        setTheme(state.theme === "dark" ? "light" : "dark");
    });

    document.getElementById("langToggle").addEventListener("click", () => {
        setLang(state.lang === "ka" ? "en" : "ka");
    });

    // filter
    document.querySelectorAll(".segmented__btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".segmented__btn").forEach(b => b.classList.remove("is-active"));
            btn.classList.add("is-active");
            state.filter = btn.dataset.filter;
            renderProducts();
        });
    });

    // product modal close
    document.getElementById("modalCloseBtn").addEventListener("click", () => setProductModalOpen(false));
    document.getElementById("productModal").addEventListener("click", (e) => {
        const target = e.target;
        if (target && target.dataset && target.dataset.close === "true") setProductModalOpen(false);
    });

    // cart open/close
    document.getElementById("cartToggle").addEventListener("click", () => openCart(true));
    document.getElementById("cartDrawer").addEventListener("click", (e) => {
        const target = e.target;
        if (target && target.dataset && target.dataset.close === "true") openCart(false);
    });

    document.getElementById("clearCartBtn").addEventListener("click", clearCart);

    document.getElementById("checkoutBtn").addEventListener("click", () => {
        if (!state.cart.length) return;
        updateCheckoutTotal();
        openCheckout(true);
    });

    // checkout modal close
    document.getElementById("checkoutModal").addEventListener("click", (e) => {
        const target = e.target;
        if (target && target.dataset && target.dataset.close === "true") openCheckout(false);
    });

    // checkout form submit
    document.getElementById("checkoutForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const data = {
            fullName: fd.get("fullName") || "",
            phone: fd.get("phone") || "",
            city: fd.get("city") || "",
            address: fd.get("address") || ""
        };
        placeOrder(data);
    });

    // confirm modal close + copy
    const confirmModal = document.getElementById("confirmModal");
    if (confirmModal) {
        confirmModal.addEventListener("click", (e) => {
            const target = e.target;
            if (target && target.dataset && target.dataset.close === "true") openConfirm(false);
        });
    }

    const copyBtn = document.getElementById("copyOrderIdBtn");
    if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
            const idText = document.getElementById("confirmOrderId")?.textContent || "";
            try {
                await navigator.clipboard.writeText(idText);
                const old = copyBtn.textContent;
                copyBtn.textContent = t("copied");
                setTimeout(() => {
                    copyBtn.textContent = old;
                }, 1200);
            } catch {
                // fallback
                prompt(t("copy") + ":", idText);
            }
        });
    }


    // escape to close
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            setProductModalOpen(false);
            openCheckout(false);
            openCart(false);
        }
    });


    // Prefill checkout fields from saved customer (optional)
    try {
        const saved = JSON.parse(localStorage.getItem("dala_customer") || "null");
        if (saved) {
            const f1 = document.getElementById("fullName");
            const f2 = document.getElementById("phone");
            const f3 = document.getElementById("city");
            const f4 = document.getElementById("address");
            if (f1 && saved.fullName) f1.value = saved.fullName;
            if (f2 && saved.phone) f2.value = saved.phone;
            if (f3 && saved.city) f3.value = saved.city;
            if (f4 && saved.address) f4.value = saved.address;
        }
    } catch {}

    // render initial

    // search + sort
    const searchInput = document.getElementById("searchInput");
    const sortSelect = document.getElementById("sortSelect");

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            state.searchQuery = searchInput.value || "";
            renderProducts();
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener("change", () => {
            state.sortMode = sortSelect.value || "default";
            renderProducts();
        });
    }

    renderProducts();
    renderCart();
    updateMainWhatsAppLink();
}

document.addEventListener("DOMContentLoaded", init);
