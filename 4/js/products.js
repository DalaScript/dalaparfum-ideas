// js/products.js
// Product data - you will expand this with your actual products
// js/products.js - Updated product data
const productsData = [{
        id: 1,
        brand: "Dior",
        name: "Sauvage",
        notes: "ფრეში, წიწაკა, ამბრელი",
        image: "dior-sauvage.jpg",
        sizes: [{
                size: "3ml",
                price: 22
            },
            {
                size: "5ml",
                price: 38
            },
            {
                size: "10ml",
                price: 65
            }
        ],
        filters: {
            brand: "Dior",
            notes: ["fresh", "spicy"],
            size: [3, 5, 10],
            gender: ["men"]
        }
    },
    {
        id: 2,
        brand: "Paco Rabanne",
        name: "1 Million",
        notes: "ტკბილი, არომატული, ამბრელი",
        image: "paco-rabanne-1-million.webp",
        sizes: [{
                size: "3ml",
                price: 20
            },
            {
                size: "5ml",
                price: 35
            },
            {
                size: "10ml",
                price: 60
            }
        ],
        filters: {
            brand: "Paco Rabanne",
            notes: ["sweet"],
            size: [3, 5, 10],
            gender: ["men"]
        }
    },
    {
        id: 3,
        brand: "Carolina Herrera",
        name: "Bad Boy",
        notes: "ხის, ცხარე, ტონკა ლობიო",
        image: "carolina-herrera-bad-boy.avif",
        sizes: [{
                size: "3ml",
                price: 25
            },
            {
                size: "5ml",
                price: 38
            },
            {
                size: "10ml",
                price: 68
            }
        ],
        filters: {
            brand: "Carolina Herrera",
            notes: ["woody", "spicy"],
            size: [3, 5, 10],
            gender: ["men"]
        }
    },
    {
        id: 4,
        brand: "Azzaro",
        name: "The Most Wanted",
        notes: "ტკბილი, არომატული, ცედრი",
        image: "azzaro-the-most-wanted.avif",
        sizes: [{
                size: "3ml",
                price: 23
            },
            {
                size: "5ml",
                price: 38
            },
            {
                size: "10ml",
                price: 65
            }
        ],
        filters: {
            brand: "Azzaro",
            notes: ["sweet"],
            size: [3, 5, 10],
            gender: ["men"]
        }
    },
    {
        id: 5,
        brand: "Chanel",
        name: "Coco Mademoiselle",
        notes: "ნამდვილი ფორთოხალი, ვარდი, პატჩული",
        image: "valentino-uomo-born-in-roma.avif",
        sizes: [{
                size: "3ml",
                price: 28
            },
            {
                size: "5ml",
                price: 45
            },
            {
                size: "10ml",
                price: 75
            }
        ],
        filters: {
            brand: "Chanel",
            notes: ["fresh", "sweet"],
            size: [3, 5, 10],
            gender: ["women"]
        }
    },
    {
        id: 6,
        brand: "Yves Saint Laurent",
        name: "Black Opium",
        notes: "ყავა, ვანილი, თეთრი ყვავილები",
        image: "giorgio-armani-acqua-di-gioia.avif",
        sizes: [{
                size: "3ml",
                price: 26
            },
            {
                size: "5ml",
                price: 42
            },
            {
                size: "10ml",
                price: 70
            }
        ],
        filters: {
            brand: "Yves Saint Laurent",
            notes: ["sweet"],
            size: [3, 5, 10],
            gender: ["women"]
        }
    }
];

// Function to render products
function renderProducts(products) {
    const productsGrid = document.getElementById('productsGrid');

    if (!productsGrid) return;

    if (products.length === 0) {
        productsGrid.innerHTML = '<p class="products-grid__loading">პროდუქტები არ მოიძებნა</p>';
        return;
    }

    let html = '';

    products.forEach(product => {
        // Generate size buttons HTML
        let sizeButtons = '';
        product.sizes.forEach((sizeObj, index) => {
            const activeClass = index === 0 ? ' size-selector--active' : '';
            sizeButtons += `<button class="size-selector${activeClass}" data-product-id="${product.id}" data-size="${sizeObj.size}" data-price="${sizeObj.price}">${sizeObj.size}</button>`;
        });

        // Product card HTML
        html += `
        <article class="product-card" data-product-id="${product.id}">
            <div class="product-card__image-container">
                <img src="./assets/images/${product.image || 'placeholder.jpg'}" alt="${product.brand} ${product.name}" class="product-card__image">
            </div>
            <div class="product-card__content">
                <p class="product-card__brand">${product.brand}</p>
                <h3 class="product-card__name">${product.name}</h3>
                <p class="product-card__notes">${product.notes}</p>
                <div class="product-card__sizes">${sizeButtons}</div>
                <div class="product-card__footer">
                    <div class="product-card__price">
                        <span class="product-card__price-value">${product.sizes[0].price}</span> GEL
                    </div>
                    <button class="btn-cart" data-product-id="${product.id}">
                        <svg class="btn-cart__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                        </svg>
                        კალათაში
                    </button>
                </div>
            </div>
        </article>
        `;
    });

    productsGrid.innerHTML = html;

    // Attach event listeners to the new elements
    attachProductCardEvents();
}

// Function to handle product card interactions
function attachProductCardEvents() {
    // Size selector clicks
    document.querySelectorAll('.size-selector').forEach(button => {
        button.addEventListener('click', function () {
            const productId = this.getAttribute('data-product-id');
            const newPrice = this.getAttribute('data-price');

            // Update active state
            this.closest('.product-card__sizes').querySelectorAll('.size-selector').forEach(btn => {
                btn.classList.remove('size-selector--active');
            });
            this.classList.add('size-selector--active');

            // Update price display
            const priceElement = this.closest('.product-card').querySelector('.product-card__price-value');
            if (priceElement) {
                priceElement.textContent = newPrice;
            }
        });
    });

    // Add to cart button clicks
    document.querySelectorAll('.btn-cart').forEach(button => {
        button.addEventListener('click', function () {
            const productId = this.getAttribute('data-product-id');
            const productCard = this.closest('.product-card');

            // Get selected size and price
            const activeSizeBtn = productCard.querySelector('.size-selector--active');
            const size = activeSizeBtn.getAttribute('data-size');
            const price = activeSizeBtn.getAttribute('data-price');

            // Get product info
            const brand = productCard.querySelector('.product-card__brand').textContent;
            const name = productCard.querySelector('.product-card__name').textContent;

            // Add to cart (we'll implement this function in cart.js later)
            if (typeof addToCart === 'function') {
                addToCart({
                    id: productId,
                    brand: brand,
                    name: name,
                    size: size,
                    price: parseInt(price)
                });

                // Visual feedback
                this.classList.add('btn-cart--added');
                this.innerHTML = `
                    <svg class="btn-cart__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    დამატებული
                `;

                setTimeout(() => {
                    this.classList.remove('btn-cart--added');
                    this.innerHTML = `
                        <svg class="btn-cart__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                        </svg>
                        კალათაში
                    `;
                }, 1500);
            }
        });
    });
}

// Initialize products on page load
document.addEventListener('DOMContentLoaded', function () {
    renderProducts(productsData);
});