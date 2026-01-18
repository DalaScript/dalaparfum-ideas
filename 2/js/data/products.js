export const PRODUCTS = [
    // MEN
    {
        id: "dior-sauvage",
        brand: "Dior",
        name: "Sauvage",
        fullName: "Dior Sauvage",
        gender: "men",
        sizesMl: [3, 5, 10],
        pricesGEL: {
            3: 25.90,
            5: 38.90,
            10: 56.90
        },
        images: {
            // You can use local files OR paste direct image URLs later
            cover: "assets/images/products/dior-sauvage.jpg",
            gallery: [],
        },
        copy: {
            ka: "სუფთა და უნივერსალური სურნელი ყოველდღიური გამოყენებისთვის. ხელმისაწვდომია 3ml/5ml/10ml ფორმატებში.",
            en: "A clean, versatile scent for everyday wear. Available in 3ml/5ml/10ml sizes.",
        },
        notes: {
            top: [],
            middle: [],
            base: []
        }, // optional, fill later
    },
    {
        id: "paco-1-million",
        brand: "Paco Rabanne",
        name: "1 Million",
        fullName: "Paco Rabanne 1 Million",
        gender: "men",
        sizesMl: [3, 5, 10],
        pricesGEL: {
            3: 17.90,
            5: 26.90,
            10: 39.90
        },
        images: {
            cover: "assets/images/products/paco-rabanne-1-million.webp",
            gallery: []
        },
        copy: {
            ka: "თბილი, ტკბილი და გამორჩეული სურნელი საღამოსთვის. 3ml/5ml/10ml.",
            en: "Warm, sweet, and distinctive—great for evenings. 3ml/5ml/10ml.",
        },
        notes: {
            top: [],
            middle: [],
            base: []
        },
    },
    {
        id: "ch-bad-boy",
        brand: "Carolina Herrera",
        name: "Bad Boy",
        fullName: "Carolina Herrera Bad Boy",
        gender: "men",
        sizesMl: [3, 5, 10],
        pricesGEL: {
            3: 29.90,
            5: 44.90,
            10: 69.90
        },
        images: {
            cover: "assets/images/products/carolina-herrera-bad-boy.avif",
            gallery: []
        },
        copy: {
            ka: "ინტენსიური და თანამედროვე სურნელი, ძლიერი შთაბეჭდილებისთვის. 3ml/5ml/10ml.",
            en: "Intense and modern, made to stand out. 3ml/5ml/10ml.",
        },
        notes: {
            top: [],
            middle: [],
            base: []
        },
    },
    {
        id: "azzaro-the-most-wanted",
        brand: "Azzaro",
        name: "The Most Wanted",
        fullName: "Azzaro The Most Wanted",
        gender: "men",
        sizesMl: [3, 5, 10],
        pricesGEL: {
            3: 26.90,
            5: 39.90,
            10: 59.90
        },
        images: {
            over: "assets/images/products/azzaro-the-most-wanted.avif",
            gallery: []
        },
        copy: {
            ka: "მკვეთრი და ენერგიული სურნელი, თანამედროვე სტილით. 3ml/5ml/10ml.",
            en: "Bold and energetic with a modern signature. 3ml/5ml/10ml.",
        },
        notes: {
            top: [],
            middle: [],
            base: []
        },
    },
    {
        id: "valentino-uomo-born-in-roma",
        brand: "Valentino",
        name: "Uomo Born in Roma",
        fullName: "Valentino Uomo Born in Roma",
        gender: "men",
        sizesMl: [3, 5, 10],
        pricesGEL: {
            3: 34.90,
            5: 49.90,
            10: 84.90
        },
        images: {
            cover: "assets/images/products/valentino-uomo-born-in-roma.avif",
            gallery: []
        },
        copy: {
            ka: "პრესთიჟული და დახვეწილი სურნელი — განსაკუთრებული შემთხვევებისთვისაც. 3ml/5ml/10ml.",
            en: "Refined and premium—also ideal for special occasions. 3ml/5ml/10ml.",
        },
        notes: {
            top: [],
            middle: [],
            base: []
        },
    },

    // WOMEN
    {
        id: "armani-acqua-di-gioia",
        brand: "Giorgio Armani",
        name: "Acqua di Gioia",
        fullName: "Giorgio Armani Acqua di Gioia",
        gender: "women",
        sizesMl: [3, 5, 10],
        pricesGEL: {
            3: 24.90,
            5: 36.90,
            10: 54.90
        },
        images: {
            cover: "assets/images/products/giorgio-armani-acqua-di-gioia.avif",
            gallery: []
        },
        copy: {
            ka: "სუფთა და ფერადი სურნელი, მსუბუქი და ყოველდღიური. 3ml/5ml/10ml.",
            en: "Fresh and bright—light, clean, and everyday-friendly. 3ml/5ml/10ml.",
        },
        notes: {
            top: [],
            middle: [],
            base: []
        },
    },
    {
        id: "ch-212-sexy",
        brand: "Carolina Herrera",
        name: "212 Sexy",
        fullName: "Carolina Herrera 212 Sexy",
        gender: "women",
        sizesMl: [3, 5, 10],
        pricesGEL: {
            3: 24.90,
            5: 36.90,
            10: 54.90
        },
        images: {
            cover: "assets/images/products/carolina-herrera-212-sexy.jpg",
            gallery: []
        },
        copy: {
            ka: "ქალური და თბილი სურნელი — ელეგანტური და მიმზიდველი. 3ml/5ml/10ml.",
            en: "Warm and feminine—elegant and alluring. 3ml/5ml/10ml.",
        },
        notes: {
            top: [],
            middle: [],
            base: []
        },
    },
];

export function findProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
}

export function minPrice(product) {
    const vals = Object.values(product.pricesGEL || {});
    return vals.length ? Math.min(...vals) : null;
}
