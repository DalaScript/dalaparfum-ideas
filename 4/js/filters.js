// js/filters.js
// Filter state
let activeFilters = {
    brand: [],
    note: [],
    size: []
};

let currentSort = 'default';

// DOM Elements
let filterToggle, filtersSidebar, filtersClose, applyFilters, clearFilters;
let brandCheckboxes, noteCheckboxes, sizeCheckboxes, sortSelect;

// Initialize filter system
function initFilters() {
    // Get DOM elements
    filterToggle = document.getElementById('filterToggle');
    filtersSidebar = document.getElementById('filtersSidebar');
    filtersClose = document.getElementById('filtersClose');
    applyFilters = document.getElementById('applyFilters');
    clearFilters = document.getElementById('clearFilters');
    sortSelect = document.getElementById('sortSelect');

    // Get all filter checkboxes
    brandCheckboxes = document.querySelectorAll('input[name="brand"][data-filter="brand"]');
    noteCheckboxes = document.querySelectorAll('input[name="note"][data-filter="note"]');
    sizeCheckboxes = document.querySelectorAll('input[name="size"][data-filter="size"]');

    // Load saved filters from localStorage
    loadSavedFilters();

    // Set up event listeners
    setupEventListeners();

    // Apply filters initially
    applyFilterLogic();
}

// Load saved filters from localStorage
function loadSavedFilters() {
    const savedFilters = localStorage.getItem('dalaFilters');
    const savedSort = localStorage.getItem('dalaSort');

    if (savedFilters) {
        activeFilters = JSON.parse(savedFilters);

        // Restore checkbox states
        brandCheckboxes.forEach(cb => {
            if (activeFilters.brand.includes(cb.value)) {
                cb.checked = true;
            }
        });

        noteCheckboxes.forEach(cb => {
            if (activeFilters.note.includes(cb.value)) {
                cb.checked = true;
            }
        });

        sizeCheckboxes.forEach(cb => {
            if (activeFilters.size.includes(cb.value)) {
                cb.checked = true;
            }
        });
    }

    if (savedSort && sortSelect) {
        sortSelect.value = savedSort;
        currentSort = savedSort;
    }
}

// Set up all event listeners
function setupEventListeners() {
    // Mobile filter toggle
    if (filterToggle && filtersSidebar) {
        filterToggle.addEventListener('click', () => {
            filtersSidebar.classList.add('filters--active');
        });
    }

    // Close filters on mobile
    if (filtersClose) {
        filtersClose.addEventListener('click', () => {
            filtersSidebar.classList.remove('filters--active');
        });
    }

    // Apply filters button
    if (applyFilters) {
        applyFilters.addEventListener('click', () => {
            updateActiveFilters();
            applyFilterLogic();
            if (window.innerWidth <= 768) {
                filtersSidebar.classList.remove('filters--active');
            }
        });
    }

    // Clear filters button
    if (clearFilters) {
        clearFilters.addEventListener('click', clearAllFilters);
    }

    // Sort dropdown
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            localStorage.setItem('dalaSort', currentSort);
            applyFilterLogic();
        });
    }

    // Close filters when clicking outside on mobile
    document.addEventListener('click', (event) => {
        if (window.innerWidth <= 768 &&
            filtersSidebar &&
            filtersSidebar.classList.contains('filters--active') &&
            !filtersSidebar.contains(event.target) &&
            event.target !== filterToggle) {
            filtersSidebar.classList.remove('filters--active');
        }
    });
}

// Update activeFilters object from checkbox states
function updateActiveFilters() {
    activeFilters = {
        brand: Array.from(brandCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value),
        note: Array.from(noteCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value),
        size: Array.from(sizeCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => parseInt(cb.value))
    };

    // Save to localStorage
    localStorage.setItem('dalaFilters', JSON.stringify(activeFilters));
}

// Clear all filters
function clearAllFilters() {
    // Clear checkboxes
    brandCheckboxes.forEach(cb => cb.checked = false);
    noteCheckboxes.forEach(cb => cb.checked = false);
    sizeCheckboxes.forEach(cb => cb.checked = false);

    // Clear filter state
    activeFilters = {
        brand: [],
        note: [],
        size: []
    };

    // Clear sort
    if (sortSelect) sortSelect.value = 'default';
    currentSort = 'default';

    // Clear localStorage
    localStorage.removeItem('dalaFilters');
    localStorage.removeItem('dalaSort');

    // Apply empty filters
    applyFilterLogic();
}

// Main filter logic: filter and sort products
function applyFilterLogic() {
    // Get all products from productsData (from products.js)
    if (typeof productsData === 'undefined') return;

    let filteredProducts = [...productsData];

    // Apply brand filter
    if (activeFilters.brand.length > 0) {
        filteredProducts = filteredProducts.filter(product =>
            activeFilters.brand.includes(product.filters.brand)
        );
    }

    // Apply note filter (product can have multiple notes)
    if (activeFilters.note.length > 0) {
        filteredProducts = filteredProducts.filter(product => {
            return activeFilters.note.some(note =>
                product.filters.notes.includes(note)
            );
        });
    }

    // Apply size filter
    if (activeFilters.size.length > 0) {
        filteredProducts = filteredProducts.filter(product => {
            return activeFilters.size.some(size =>
                product.filters.size.includes(size)
            );
        });
    }

    // Apply sorting
    filteredProducts = sortProducts(filteredProducts, currentSort);

    // Update product display
    if (typeof renderProducts === 'function') {
        renderProducts(filteredProducts);
    }
}

// Sort products based on currentSort value
function sortProducts(products, sortType) {
    const sorted = [...products];

    switch (sortType) {
        case 'price-asc':
            return sorted.sort((a, b) => a.sizes[0].price - b.sizes[0].price);
        case 'price-desc':
            return sorted.sort((a, b) => b.sizes[0].price - a.sizes[0].price);
        case 'name-asc':
            return sorted.sort((a, b) => a.name.localeCompare(b.name, 'ka'));
        default:
            return sorted; // Default order (as in array)
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initFilters);

// Make applyFilterLogic available globally for other scripts
window.applyFilterLogic = applyFilterLogic;