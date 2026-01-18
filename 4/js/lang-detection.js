// js/lang-detection.js - Simple browser language detection
(function () {
    // Only run if no language is saved yet
    if (!localStorage.getItem('dalaLanguage')) {
        const browserLang = navigator.language || navigator.userLanguage;

        // If browser is set to English, suggest English
        if (browserLang.startsWith('en')) {
            // Optional: Show a popup asking if they want English
            // For now, we'll just set it to Georgian as default per your requirement
            localStorage.setItem('dalaLanguage', 'ka');
        }
    }
})();