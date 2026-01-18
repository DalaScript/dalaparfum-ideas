// js/language-switcher.js - Complete language switcher
let translations = {};
let currentLang = localStorage.getItem('dalaLanguage') || 'ka';

// Load translations from JSON file
async function loadTranslations() {
    try {
        const response = await fetch('./data/translations.json');
        translations = await response.json();
        applyLanguage(currentLang);
    } catch (error) {
        console.error('Failed to load translations:', error);
        // Fallback to hardcoded basic translations
        translations = getFallbackTranslations();
        applyLanguage(currentLang);
    }
}

// Fallback translations if JSON fails to load
function getFallbackTranslations() {
    return {
        common: {
            home: {
                ka: "მთავარი",
                en: "Home"
            },
            products: {
                ka: "პროდუქტები",
                en: "Products"
            },
            contact: {
                ka: "კონტაქტი",
                en: "Contact"
            },
            cart: {
                ka: "კალათაში",
                en: "Add to Cart"
            }
        }
    };
}

// Apply language to the entire page
function applyLanguage(lang) {
    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Update page title if translation exists
    if (translations.site?.title?. [lang]) {
        document.title = translations.site.title[lang];
    }

    // Update all elements with data-key attribute
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        const value = getTranslation(key, lang);

        if (value && value !== key) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = value;
            } else {
                element.textContent = value;
            }
        }
    });

    // Update select options (cities)
    updateSelectOptions(lang);

    // Update button texts
    updateButtonTexts(lang);

    // Update product filters and sort
    updateFilterLabels(lang);

    // Update checkout order message if on checkout page
    if (typeof updateOrderMessage === 'function' && window.location.pathname.includes('checkout')) {
        updateOrderMessage();
    }

    // Save language preference
    localStorage.setItem('dalaLanguage', lang);
    currentLang = lang;

    // Update language switcher button
    updateLanguageSwitcherButton(lang);
}

// Get translation for a specific key
function getTranslation(key, lang = currentLang) {
    const keys = key.split('.');
    let value = translations;

    for (const k of keys) {
        if (value && value[k]) {
            value = value[k];
        } else {
            return key; // Return key if translation not found
        }
    }

    return value[lang] || key;
}

// Update city select options
function updateSelectOptions(lang) {
    const citySelect = document.getElementById('city');
    if (!citySelect || !translations.cities) return;

    // Store current value
    const currentValue = citySelect.value;

    // Update options
    Array.from(citySelect.options).forEach(option => {
        if (option.value && translations.cities[option.value]?. [lang]) {
            option.textContent = translations.cities[option.value][lang];
        }
    });

    // Restore selection
    citySelect.value = currentValue;
}

// Update button texts
function updateButtonTexts(lang) {
    // Common buttons
    const buttons = {
        'nextStepBtn': 'checkout.step1_title',
        'prevStepBtn': 'common.back',
        'newOrderBtn': 'common.newOrder',
        'copyOrderBtn': 'common.copyText',
        'sendOrderBtn': 'checkout.send',
        'applyFilters': 'common.apply',
        'clearFilters': 'common.clear',
        'filterToggle': 'common.filters'
    };

    Object.entries(buttons).forEach(([id, key]) => {
        const button = document.getElementById(id);
        if (button) {
            const translation = getTranslation(key, lang);
            if (translation !== key) {
                // For send button, keep platform name
                if (id === 'sendOrderBtn') {
                    const platformSpan = document.getElementById('selectedPlatform');
                    const platformText = platformSpan ? platformSpan.textContent : '';
                    button.innerHTML = `${translation} ${platformText}`;
                } else {
                    button.textContent = translation;
                }
            }
        }
    });
}

// Update filter labels
function updateFilterLabels(lang) {
    // Filter group titles
    document.querySelectorAll('.filter-group__title').forEach(title => {
        const keyMap = {
            'ბრენდი': 'products.filter_brand',
            'ნოტები': 'products.filter_notes',
            'ზომა (მლ)': 'products.filter_size'
        };

        const originalText = title.dataset.original || title.textContent;
        title.dataset.original = originalText;

        if (keyMap[originalText]) {
            const translation = getTranslation(keyMap[originalText], lang);
            if (translation !== keyMap[originalText]) {
                title.textContent = translation;
            }
        }
    });

    // Checkbox labels
    const noteTranslations = {
        'ხის': 'products.note_woody',
        'ფრეში': 'products.note_fresh',
        'ტკბილი': 'products.note_sweet',
        'ცხარე': 'products.note_spicy'
    };

    document.querySelectorAll('.checkbox__label').forEach(label => {
        const originalText = label.dataset.original || label.textContent;
        label.dataset.original = originalText;

        if (noteTranslations[originalText]) {
            const translation = getTranslation(noteTranslations[originalText], lang);
            if (translation !== noteTranslations[originalText]) {
                label.textContent = translation;
            }
        }
    });

    // Sort dropdown
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        const optionMap = {
            'სტანდარტული': 'common.sortDefault',
            'ფასი: დაბლიდან მაღლა': 'common.sortPriceAsc',
            'ფასი: მაღლიდან დაბლა': 'common.sortPriceDesc',
            'სახელი: ა-ჲ': 'common.sortNameAsc'
        };

        Array.from(sortSelect.options).forEach(option => {
            const originalText = option.dataset.original || option.textContent;
            option.dataset.original = originalText;

            if (optionMap[originalText]) {
                const translation = getTranslation(optionMap[originalText], lang);
                if (translation !== optionMap[originalText]) {
                    option.textContent = translation;
                }
            }
        });
    }
}

// Update language switcher button appearance
function updateLanguageSwitcherButton(lang) {
    const button = document.getElementById('langToggle');
    if (!button) return;

    // Update button text based on current language
    const nextLang = lang === 'ka' ? 'EN' : 'GE';

    // Update aria-label
    button.setAttribute('aria-label', lang === 'ka' ? 'Change to English' : 'Change to Georgian');

    // Update active state in CSS (handled by CSS attribute selector)
    document.documentElement.setAttribute('data-lang', lang);
}

// Toggle between languages
function toggleLanguage() {
    const newLang = currentLang === 'ka' ? 'en' : 'ka';
    applyLanguage(newLang);
}

// Initialize language switcher
function initLanguageSwitcher() {
    const langToggle = document.getElementById('langToggle');

    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }

    // Load translations and apply current language
    loadTranslations();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initLanguageSwitcher);

// Make functions available globally
window.getTranslation = getTranslation;
window.currentLanguage = () => currentLang;