// js/products.js
// Product catalog for DalaParfum.
// "details" is optional and used to enrich the product modal (notes, longevity, vibe).

window.DALA_PRODUCTS = [
    // MEN
    {
        id: "dior-sauvage",
        brand: "Dior",
        name: "Sauvage",
        gender: "men",
        image: "./assets/images/products/dior-sauvage.jpg",
        prices: {
            "3": 25,
            "5": 38,
            "10": 65
        },
        details: {
            accords: ["fresh spicy", "citrus", "aromatic", "woody", "ambery"],
            notes: {
                top: ["Calabrian bergamot", "pepper"],
                heart: ["lavender", "Sichuan pepper", "geranium"],
                base: ["ambroxan", "cedar", "labdanum"]
            },
            longevity: "8–10h",
            sillage: "moderate–strong",
            vibe: {
                ka: "სუფთა, მამაკაცური, ყოველდღიური/უნივერსალური.",
                en: "Clean, masculine, everyday versatile."
            }
        }
    },
    {
        id: "paco-1-million",
        brand: "Paco Rabanne",
        name: "1 Million",
        gender: "men",
        image: "./assets/images/products/paco-rabanne-1-million.webp",
        prices: {
            "3": 25,
            "5": 38,
            "10": 65
        },
        details: {
            accords: ["sweet", "spicy", "citrus", "leather", "amber"],
            notes: {
                top: ["blood mandarin", "grapefruit", "mint"],
                heart: ["cinnamon", "spicy notes", "rose"],
                base: ["amber", "leather", "patchouli"]
            },
            longevity: "7–9h",
            sillage: "strong",
            vibe: {
                ka: "ტკბილ-სპაისი, კლუბისთვის/საღამოსთვის.",
                en: "Sweet spicy, great for nights out."
            }
        }
    },
    {
        id: "ch-bad-boy",
        brand: "Carolina Herrera",
        name: "Bad Boy",
        gender: "men",
        image: "./assets/images/products/carolina-herrera-bad-boy.avif",
        prices: {
            "3": 25,
            "5": 38,
            "10": 65
        },
        details: {
            accords: ["spicy", "woody", "cacao", "amber", "aromatic"],
            notes: {
                top: ["white pepper", "bergamot", "pink pepper"],
                heart: ["cedarwood", "clary sage"],
                base: ["tonka bean", "cacao"]
            },
            longevity: "6–8h",
            sillage: "moderate",
            vibe: {
                ka: "სპაისი-კაკაო, თამამი და თანამედროვე.",
                en: "Spicy cocoa, bold and modern."
            }
        }
    },
    {
        id: "azzaro-most-wanted",
        brand: "Azzaro",
        name: "The Most Wanted",
        gender: "men",
        image: "./assets/images/products/azzaro-the-most-wanted.avif",
        prices: {
            "3": 25,
            "5": 38,
            "10": 65
        },
        details: {
            accords: ["sweet", "amber", "spicy", "gourmand", "woody"],
            notes: {
                top: ["cardamom"],
                heart: ["toffee"],
                base: ["amberwood"]
            },
            longevity: "8–10h",
            sillage: "strong",
            vibe: {
                ka: "ძალიან "
            }
        }
    },

    {
        id: "valentino-uomo-born-in-roma",
        brand: "Valentino",
        name: "Uomo Born in Roma",
        gender: "men",
        image: "./assets/images/products/valentino-uomo-born-in-roma.avif",
        prices: {
            "3": 25,
            "5": 38,
            "10": 65
        },
        details: {
            accords: ["woody", "mineral", "aromatic", "spicy", "vetiver"],
            notes: {
                top: ["mineral notes", "violet leaf", "salt"],
                heart: ["sage", "ginger"],
                base: ["vetiver", "woody notes"]
            },
            longevity: "6–8h",
            sillage: "moderate",
            vibe: {
                ka: "კერძო/სუფთა ვეტივერი, ქალაქური და ელეგანტური.",
                en: "Urban, clean vetiver with a mineral twist."
            }
        }
    },

    // WOMEN
    {
        id: "armani-acqua-di-gioia",
        brand: "Giorgio Armani",
        name: "Acqua di Gioia",
        gender: "women",
        image: "./assets/images/products/giorgio-armani-acqua-di-gioia.avif",
        prices: {
            "3": 23,
            "5": 35,
            "10": 60
        },
        details: {
            accords: ["fresh", "aquatic", "citrus", "white floral", "woody"],
            notes: {
                top: ["Amalfi lemon", "mint"],
                heart: ["water jasmine"],
                base: ["cedar", "brown sugar", "labdanum"]
            },
            longevity: "6–8h",
            sillage: "moderate",
            vibe: {
                ka: "სუფთა და ზღვისებრი, ყოველდღიური.",
                en: "Fresh aquatic, easy everyday wear."
            }
        }
    },
    {
        id: "ch-212-sexy",
        brand: "Carolina Herrera",
        name: "212 Sexy",
        gender: "women",
        image: "./assets/images/products/carolina-herrera-212-sexy.jpg",
        prices: {
            "3": 23,
            "5": 35,
            "10": 60
        },
        details: {
            accords: ["sweet", "vanilla", "powdery", "floral", "amber"],
            notes: {
                top: ["pink pepper", "mandarin", "bergamot"],
                heart: ["cotton candy accord", "gardenia", "rose"],
                base: ["vanilla", "sandalwood", "musk"]
            },
            longevity: "6–8h",
            sillage: "moderate",
            vibe: {
                ka: "ტკბილი-ვანილი, ძალიან ქალური, საღამოსთვის.",
                en: "Sweet vanilla, feminine, great for evenings."
            }
        }
    }
];
