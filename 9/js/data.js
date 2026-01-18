export const PRODUCTS = [{
        id: "dp-001",
        brand: "Dior",
        name: {
            en: "Sauvage",
            ka: "სავაჟი"
        },
        gender: "men",
        family: "fresh",
        priceBySize: {
            "3": 15,
            "5": 22,
            "10": 38
        },
        sizes: [3, 5, 10],
        images: ["assets/images/p1_1.jpg", "assets/images/p1_2.jpg", "assets/images/p1_3.jpg"],
        short: {
            en: "Fresh, spicy, signature modern classic.",
            ka: "სუფთა, სანელებლიანი, თანამედროვე კლასიკა."
        },
        notes: {
            en: ["Bergamot", "Ambroxan", "Pepper"],
            ka: ["ბერგამოტი", "ამბროქსანი", "პილპილი"]
        }
    },
    {
        id: "dp-002",
        brand: "Chanel",
        name: {
            en: "Bleu de Chanel",
            ka: "ბლუ დე შანელი"
        },
        gender: "men",
        family: "woody",
        priceBySize: {
            "3": 17,
            "5": 25,
            "10": 42
        },
        sizes: [3, 5, 10],
        images: ["assets/images/p2_1.jpg", "assets/images/p2_2.jpg", "assets/images/p2_3.jpg"],
        short: {
            en: "Elegant woody-aromatic with depth.",
            ka: "ელეგანტური ხისებრი-არომატული სიღრმით."
        },
        notes: {
            en: ["Citrus", "Incense", "Cedar"],
            ka: ["ციტრუსი", "საკმეველი", "კედარი"]
        }
    },
    {
        id: "dp-003",
        brand: "YSL",
        name: {
            en: "Libre",
            ka: "ლიბრე"
        },
        gender: "women",
        family: "floral",
        priceBySize: {
            "3": 16,
            "5": 24,
            "10": 40
        },
        sizes: [3, 5, 10],
        images: ["assets/images/p3_1.jpg", "assets/images/p3_2.jpg", "assets/images/p3_3.jpg"],
        short: {
            en: "Floral, bold, confident.",
            ka: "ყვავილოვანი, თამამი, თავდაჯერებული."
        },
        notes: {
            en: ["Lavender", "Orange Blossom", "Vanilla"],
            ka: ["ლავანდა", "ფორთოხლის ყვავილი", "ვანილი"]
        }
    },
    {
        id: "dp-004",
        brand: "Tom Ford",
        name: {
            en: "Oud Wood",
            ka: "აუდ ვუდი"
        },
        gender: "unisex",
        family: "woody",
        priceBySize: {
            "3": 25,
            "5": 38,
            "10": 65
        },
        sizes: [3, 5, 10],
        images: ["assets/images/p4_1.jpg", "assets/images/p4_2.jpg", "assets/images/p4_3.jpg"],
        short: {
            en: "Smooth oud, warm woods, luxurious.",
            ka: "რბილი აუდი, თბილი ხეები, ლუქს."
        },
        notes: {
            en: ["Oud", "Sandalwood", "Cardamom"],
            ka: ["აუდი", "სანდალი", "კარდამონი"]
        }
    },
    {
        id: "dp-005",
        brand: "Creed",
        name: {
            en: "Aventus",
            ka: "ავენთუსი"
        },
        gender: "men",
        family: "fresh",
        priceBySize: {
            "3": 28,
            "5": 44,
            "10": 78
        },
        sizes: [3, 5, 10],
        images: ["assets/images/p5_1.jpg", "assets/images/p5_2.jpg", "assets/images/p5_3.jpg"],
        short: {
            en: "Fresh-fruity powerhouse.",
            ka: "სუფთა-ხილოვანი ძლიერი."
        },
        notes: {
            en: ["Pineapple", "Birch", "Musk"],
            ka: ["ანანასი", "არყი", "მუშკი"]
        }
    },
    {
        id: "dp-006",
        brand: "Maison Francis Kurkdjian",
        name: {
            en: "Baccarat Rouge 540",
            ka: "ბაკარა რუჟი 540"
        },
        gender: "unisex",
        family: "amber",
        priceBySize: {
            "3": 30,
            "5": 48,
            "10": 85
        },
        sizes: [3, 5, 10],
        images: ["assets/images/p6_1.jpg", "assets/images/p6_2.jpg", "assets/images/p6_3.jpg"],
        short: {
            en: "Amber, airy sweetness, iconic trail.",
            ka: "ამბრის, ჰაეროვანი სიტკბო, გამორჩეული შლეიფი."
        },
        notes: {
            en: ["Saffron", "Amberwood", "Fir Resin"],
            ka: ["ზაფრანა", "ამბერვუდი", "ნაძვის ფისი"]
        }
    },
    {
        id: "dp-007",
        brand: "Armani",
        name: {
            en: "Acqua di Giò",
            ka: "აკვა დი ჯიო"
        },
        gender: "men",
        family: "fresh",
        priceBySize: {
            "3": 14,
            "5": 21,
            "10": 36
        },
        sizes: [3, 5, 10],
        images: ["assets/images/p7_1.jpg", "assets/images/p7_2.jpg", "assets/images/p7_3.jpg"],
        short: {
            en: "Fresh aquatic everyday staple.",
            ka: "სუფთა აკვატიკური ყოველდღიური."
        },
        notes: {
            en: ["Marine", "Bergamot", "Patchouli"],
            ka: ["ზღვის ნოტები", "ბერგამოტი", "პაჩული"]
        }
    }
];

export const COLLECTIONS = [{
        id: "fresh",
        en: "Fresh",
        ka: "სუფთა"
    },
    {
        id: "woody",
        en: "Woody",
        ka: "ხისებრი"
    },
    {
        id: "floral",
        en: "Floral",
        ka: "ყვავილოვანი"
    },
    {
        id: "amber",
        en: "Amber",
        ka: "ამბერი"
    }
];
