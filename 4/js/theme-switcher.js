// js/theme-switcher.js
(function () {
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;

    // Get saved theme or default to 'light'
    const savedTheme = localStorage.getItem('dala-theme') || 'light';
    htmlElement.setAttribute('data-theme', savedTheme);

    // Toggle function
    function toggleTheme() {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('dala-theme', newTheme);
    }

    // Attach event listener
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
})();