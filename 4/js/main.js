// js/main.js - Updated
// Initialize current year in footer
(function () {
    document.getElementById('currentYear').textContent = new Date().getFullYear();
})();

// Initialize cart if cart.js is loaded
if (typeof updateCartCount !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function () {
        updateCartCount();
    });
}