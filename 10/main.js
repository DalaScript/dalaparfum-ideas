// Application State
const state = {
    currentPage: 'home',
    theme: 'light',
    language: 'en',
    cart: [],
    products: [],
    currentProduct: null
};

// Translations
const translations = {
    en: {
        home: "Home",
        collection: "Collection",
        about: "About DalaParfum",
        "how-it-works": "How It Works",
        "delivery-payment": "Delivery & Payment",
        authenticity: "Authenticity & Process",
        faq: "FAQ",
        checkout: "Checkout",
        contact: "Contact",
        "shop-now": "Shop Now",
        "featured-collections": "Featured Collections",
        "search-placeholder": "Search perfumes...",
        "your-cart": "Your Cart",
        "total": "Total",
        "proceed-to-checkout": "Proceed to Checkout",
        "filter-perfumes": "Filter Perfumes",
        "price-range": "Price Range",
        "gender": "Gender",
        "all": "All",
        "men": "Men",
        "women": "Women",
        "unisex": "Unisex",
        "fragrance-type": "Fragrance Type",
        "fresh": "Fresh",
        "woody": "Woody",
        "floral": "Floral",
        "oriental": "Oriental",
        "apply-filters": "Apply Filters",
        "add-to-cart": "Add to Cart",
        "quantity": "Quantity",
        "description": "Description",
        "reviews": "Reviews",
        "faq-title": "Frequently Asked Questions",
        "contact-title": "Contact Us",
        "name": "Name",
        "email": "Email",
        "message": "Message",
        "send-message": "Send Message",
        "how-to-order": "How to Order",
        "order-steps": "Ordering is simple and straightforward",
        "step1": "Browse our collection",
        "step2": "Select your favorite perfume",
        "step3": "Add to cart and checkout",
        "step4": "Receive your order",
        "delivery-info": "Delivery Information",
        "payment-info": "Payment Methods",
        "authenticity-info": "Authenticity Guarantee",
        "process-info": "Our Process",
        "about-title": "About DalaParfum",
        "about-content": "We are passionate about bringing you the finest perfumes from around the world."
    },
    ka: {
        home: "მთავარი",
        collection: "კოლექცია",
        about: "DalaParfum-ის შესახებ",
        "how-it-works": "როგორ მუშაობს",
        "delivery-payment": "მიწოდება და გადახდა",
        authenticity: "ორიგინალობა და პროცესი",
        faq: "ხშირად დასმული კითხვები",
        checkout: "გადახდა",
        contact: "კონტაქტი",
        "shop-now": "შეიძინეთ ახლა",
        "featured-collections": "რეკომენდებული კოლექციები",
        "search-placeholder": "მოძებნეთ პარფიუმერია...",
        "your-cart": "თქვენი კალათა",
        "total": "სულ",
        "proceed-to-checkout": "გადახდის გვერდზე გადასვლა",
        "filter-perfumes": "პარფიუმერიის ფილტრაცია",
        "price-range": "ფასების დიაპაზონი",
        "gender": "სქესი",
        "all": "ყველა",
        "men": "კაცებისთვის",
        "women": "ქალებისთვის",
        "unisex": "უნისექსი",
        "fragrance-type": "სუნის ტიპი",
        "fresh": "ახალი",
        "woody": "ხის",
        "floral": "ყვავილოვანი",
        "oriental": "აღმოსავლური",
        "apply-filters": "ფილტრების გამოყენება",
        "add-to-cart": "კალათაში დამატება",
        "quantity": "რაოდენობა",
        "description": "აღწერა",
        "reviews": "მიმოხილვები",
        "faq-title": "ხშირად დასმული კითხვები",
        "contact-title": "დაგვიკავშირდით",
        "name": "სახელი",
        "email": "ელ. ფოსტა",
        "message": "წერილი",
        "send-message": "წერილის გაგზავნა",
        "how-to-order": "როგორ შევუკვეთოთ",
        "order-steps": "შეკვეთა მარტივი და სწრაფია",
        "step1": "გაეცანით ჩვენს კოლექციას",
        "step2": "აირჩიეთ თქვენი საყვარელი პარფიუმი",
        "step3": "დაამატეთ კალათაში და შეიძინეთ",
        "step4": "მიიღეთ თქვენი შეკვეთა",
        "delivery-info": "მიწოდების ინფორმაცია",
        "payment-info": "გადახდის მეთოდები",
        "authenticity-info": "ორიგინალობის გარანტია",
        "process-info": "ჩვენი პროცესი",
        "about-title": "DalaParfum-ის შესახებ",
        "about-content": "ჩვენ ვართ დაინტერესებული, რომ მოგაწოდოთ საუკეთესო პარფიუმერია მთელი მსოფლიოდან."
    }
};

// Page Content Templates
const pageTemplates = {
    home: () => `
                <section class="hero">
                    <div class="container">
                        <h1>${translate('Discover Your Signature Scent')}</h1>
                        <p>${translate('Explore our exclusive collection of premium perfumes from around the world. Find the perfect fragrance that tells your story.')}</p>
                        <a href="#" class="btn btn-primary" data-page="collection">${translate('shop-now')}</a>
                    </div>
                </section>

                <div class="container">
                    <h2 class="section-title">${translate('featured-collections')}</h2>
                    <div class="products-grid" id="featuredProducts">
                        ${generateProductCards(getProducts().slice(0, 6))}
                    </div>
                </div>
            `,

    collection: () => `
                <div class="container">
                    <div class="search-filter">
                        <div class="search-box">
                            <i class="fas fa-search"></i>
                            <input type="text" id="searchInput" placeholder="${translate('search-placeholder')}">
                        </div>
                        <button class="filter-btn" id="filterToggle">
                            <i class="fas fa-filter"></i> ${translate('filter-perfumes')}
                        </button>
                    </div>
                    
                    <div class="products-grid" id="collectionProducts">
                        ${generateProductCards(getProducts())}
                    </div>
                </div>
            `,

    product: () => {
        if (!state.currentProduct) return `<div class="container"><p>Product not found</p></div>`;

        const product = state.currentProduct;
        return `
                <div class="container">
                    <div class="single-product">
                        <div class="product-gallery">
                            <img src="${product.image}" alt="${product.name}" class="main-image" id="mainImage">
                            <div class="thumbnails" id="thumbnails">
                                <img src="${product.image}" alt="${product.name}" class="thumbnail active">
                                <img src="https://images.unsplash.com/photo-1590736969956-6d9c2a8d6971?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" alt="Perfume bottle" class="thumbnail">
                                <img src="https://images.unsplash.com/photo-1590736969956-6d9c2a8d6971?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" alt="Perfume packaging" class="thumbnail">
                            </div>
                        </div>
                        
                        <div class="product-details">
                            <h1>${product.name}</h1>
                            <div class="product-price">${product.price}</div>
                            <div class="product-rating">
                                ${generateRatingStars(product.rating)}
                            </div>
                            
                            <p>${product.description}</p>
                            
                            <div class="product-actions">
                                <div class="quantity-selector">
                                    <button class="qty-btn" id="decreaseQty">-</button>
                                    <input type="text" class="qty-input" value="1" id="productQty">
                                    <button class="qty-btn" id="increaseQty">+</button>
                                </div>
                                <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                                    ${translate('add-to-cart')}
                                </button>
                            </div>
                            
                            <div style="margin-top: 30px;">
                                <h3>${translate('description')}</h3>
                                <p>This premium fragrance features notes of ${product.notes}. Perfect for ${product.occasion} occasions.</p>
                            </div>
                        </div>
                    </div>
                </div>
                `;
    },

    faq: () => `
                <div class="container page-content">
                    <h1>${translate('faq-title')}</h1>
                    
                    <div class="faq-item">
                        <div class="faq-question">
                            <span>How do I choose the right perfume?</span>
                            <i class="fas fa-chevron-down"></i>
                        </div>
                        <div class="faq-answer">
                            <p>Consider your personal style, the occasions you'll wear it for, and fragrance families you typically enjoy. We also offer samples to help you decide.</p>
                        </div>
                    </div>
                    
                    <div class="faq-item">
                        <div class="faq-question">
                            <span>How long does shipping take?</span>
                            <i class="fas fa-chevron-down"></i>
                        </div>
                        <div class="faq-answer">
                            <p>Shipping typically takes 3-5 business days within the country and 7-14 days for international orders.</p>
                        </div>
                    </div>
                    
                    <div class="faq-item">
                        <div class="faq-question">
                            <span>Do you offer international shipping?</span>
                            <i class="fas fa-chevron-down"></i>
                        </div>
                        <div class="faq-answer">
                            <p>Yes, we ship to over 50 countries worldwide. Shipping costs and times vary by destination.</p>
                        </div>
                    </div>
                    
                    <div class="faq-item">
                        <div class="faq-question">
                            <span>What is your return policy?</span>
                            <i class="fas fa-chevron-down"></i>
                        </div>
                        <div class="faq-answer">
                            <p>We accept returns within 30 days of purchase for unopened and unused products. Please contact our customer service for a return authorization.</p>
                        </div>
                    </div>
                    
                    <div class="faq-item">
                        <div class="faq-question">
                            <span>Are your perfumes authentic?</span>
                            <i class="fas fa-chevron-down"></i>
                        </div>
                        <div class="faq-answer">
                            <p>Yes, we guarantee 100% authenticity of all our products. We source directly from authorized distributors and manufacturers.</p>
                        </div>
                    </div>
                </div>
            `,

    checkout: () => `
                <div class="container page-content">
                    <h1>${translate('checkout')}</h1>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 30px;">
                        <div>
                            <h2>Shipping Information</h2>
                            <div class="contact-form">
                                <div class="form-group">
                                    <label for="name">${translate('name')}</label>
                                    <input type="text" id="name" class="form-control" required>
                                </div>
                                
                                <div class="form-group">
                                    <label for="email">${translate('email')}</label>
                                    <input type="email" id="email" class="form-control" required>
                                </div>
                                
                                <div class="form-group">
                                    <label for="address">Address</label>
                                    <textarea id="address" class="form-control" rows="3" required></textarea>
                                </div>
                                
                                <div class="form-group">
                                    <label for="phone">Phone Number</label>
                                    <input type="tel" id="phone" class="form-control" required>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <h2>Order Summary</h2>
                            <div id="checkoutItems" style="margin-bottom: 20px;">
                                <!-- Checkout items will be loaded here -->
                            </div>
                            
                            <div style="border-top: 1px solid var(--border-color); padding-top: 20px;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                                    <span>Subtotal</span>
                                    <span id="subtotal">$0.00</span>
                                </div>
                                <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                                    <span>Shipping</span>
                                    <span>$5.00</span>
                                </div>
                                <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 1.2rem;">
                                    <span>Total</span>
                                    <span id="checkoutTotal">$0.00</span>
                                </div>
                            </div>
                            
                            <button class="btn btn-primary" style="width: 100%; margin-top: 30px;">Place Order</button>
                        </div>
                    </div>
                </div>
            `,

    "how-it-works": () => `
                <div class="container page-content">
                    <h1>${translate('how-to-order')}</h1>
                    <p>${translate('order-steps')}</p>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 30px; margin: 40px 0;">
                        <div style="text-align: center;">
                            <div style="background-color: var(--primary-color); color: white; width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px; font-size: 1.5rem; font-weight: bold;">1</div>
                            <h3>${translate('step1')}</h3>
                            <p>Explore our wide selection of premium perfumes</p>
                        </div>
                        
                        <div style="text-align: center;">
                            <div style="background-color: var(--primary-color); color: white; width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px; font-size: 1.5rem; font-weight: bold;">2</div>
                            <h3>${translate('step2')}</h3>
                            <p>Choose the perfect scent for any occasion</p>
                        </div>
                        
                        <div style="text-align: center;">
                            <div style="background-color: var(--primary-color); color: white; width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px; font-size: 1.5rem; font-weight: bold;">3</div>
                            <h3>${translate('step3')}</h3>
                            <p>Add to cart and complete your purchase securely</p>
                        </div>
                        
                        <div style="text-align: center;">
                            <div style="background-color: var(--primary-color); color: white; width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px; font-size: 1.5rem; font-weight: bold;">4</div>
                            <h3>${translate('step4')}</h3>
                            <p>Enjoy fast delivery right to your doorstep</p>
                        </div>
                    </div>
                </div>
            `,

    "delivery-payment": () => `
                <div class="container page-content">
                    <h1>${translate('delivery-payment')}</h1>
                    
                    <h2>${translate('delivery-info')}</h2>
                    <p>We offer fast and reliable shipping to all regions. Standard delivery takes 3-5 business days. Express delivery is available for an additional fee with next-day delivery in major cities.</p>
                    <p>All orders are carefully packaged to ensure your perfume arrives in perfect condition. You will receive a tracking number once your order ships.</p>
                    
                    <h2>${translate('payment-info')}</h2>
                    <p>We accept the following payment methods:</p>
                    <ul style="margin-left: 20px; margin-bottom: 20px;">
                        <li>Credit/Debit Cards (Visa, MasterCard, American Express)</li>
                        <li>Bank Transfer</li>
                        <li>Cash on Delivery (available in select areas)</li>
                        <li>Digital Wallets</li>
                    </ul>
                    <p>All transactions are secured with SSL encryption for your safety.</p>
                </div>
            `,

    authenticity: () => `
                <div class="container page-content">
                    <h1>${translate('authenticity')}</h1>
                    
                    <h2>${translate('authenticity-info')}</h2>
                    <p>At DalaParfum, we guarantee that every product we sell is 100% authentic. We source directly from authorized distributors and manufacturers, ensuring you receive genuine products with original packaging.</p>
                    <p>We thoroughly inspect every item before it ships to ensure quality and authenticity. Our commitment to quality is why thousands of customers trust us for their fragrance needs.</p>
                    
                    <h2>${translate('process-info')}</h2>
                    <p>Our process begins with carefully selecting only the finest perfumes from reputable brands. Each product is stored in optimal conditions to preserve its quality until it reaches you.</p>
                    <p>When you place an order, our team carefully prepares your package with attention to detail, ensuring it arrives safely and in perfect condition.</p>
                </div>
            `,

    about: () => `
                <div class="container page-content">
                    <h1>${translate('about-title')}</h1>
                    <p>${translate('about-content')}</p>
                    
                    <h2>Our Story</h2>
                    <p>Founded in 2020, DalaParfum began with a simple mission: to make premium fragrances accessible to everyone. What started as a small boutique has grown into a trusted online destination for perfume lovers.</p>
                    
                    <h2>Our Values</h2>
                    <p>We believe in quality, authenticity, and exceptional customer service. Every product in our collection is carefully curated to ensure it meets our high standards.</p>
                    
                    <h2>Why Choose Us</h2>
                    <ul style="margin-left: 20px; margin-bottom: 20px;">
                        <li>100% authentic products with guaranteed quality</li>
                        <li>Wide selection of premium perfumes</li>
                        <li>Competitive prices and regular promotions</li>
                        <li>Fast and reliable shipping</li>
                        <li>Knowledgeable customer support</li>
                    </ul>
                </div>
            `,

    contact: () => `
                <div class="container page-content">
                    <h1>${translate('contact-title')}</h1>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 30px;">
                        <div>
                            <h2>Send us a Message</h2>
                            <div class="contact-form">
                                <div class="form-group">
                                    <label for="contactName">${translate('name')}</label>
                                    <input type="text" id="contactName" class="form-control" required>
                                </div>
                                
                                <div class="form-group">
                                    <label for="contactEmail">${translate('email')}</label>
                                    <input type="email" id="contactEmail" class="form-control" required>
                                </div>
                                
                                <div class="form-group">
                                    <label for="contactMessage">${translate('message')}</label>
                                    <textarea id="contactMessage" class="form-control" rows="5" required></textarea>
                                </div>
                                
                                <button class="btn btn-primary">${translate('send-message')}</button>
                            </div>
                        </div>
                        
                        <div>
                            <h2>Contact Information</h2>
                            <div style="margin-bottom: 30px;">
                                <h3>Address</h3>
                                <p>Tbilisi, Georgia</p>
                                
                                <h3>Phone</h3>
                                <p>+995 123 456 789</p>
                                
                                <h3>Email</h3>
                                <p>info@dalaparfum.com</p>
                                
                                <h3>Business Hours</h3>
                                <p>Monday - Friday: 10:00 - 18:00</p>
                                <p>Saturday: 11:00 - 16:00</p>
                                <p>Sunday: Closed</p>
                            </div>
                            
                            <div class="social-links">
                                <a href="https://www.instagram.com/dalaparfum" class="social-link" target="_blank">
                                    <i class="fab fa-instagram"></i>
                                </a>
                                <a href="https://www.tiktok.com/@dalaparfum" class="social-link" target="_blank">
                                    <i class="fab fa-tiktok"></i>
                                </a>
                                <a href="https://www.facebook.com/photo/?fbid=122104333352844341&set=a.122104333454844341" class="social-link" target="_blank">
                                    <i class="fab fa-facebook-f"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            `
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

function initializeApp() {
    // Load initial state
    loadProducts();
    updateCartCount();

    // Set up event listeners
    setupEventListeners();

    // Render initial page
    renderPage('home');
}

function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link, .logo, .footer-links a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            if (page) renderPage(page);
        });
    });

    // Mobile toggle
    document.getElementById('mobileToggle').addEventListener('click', function () {
        document.getElementById('mainNav').classList.toggle('show');
    });

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Language switcher
    document.getElementById('langToggle').addEventListener('click', function () {
        document.getElementById('langDropdown').classList.toggle('show');
    });

    document.querySelectorAll('.lang-option').forEach(option => {
        option.addEventListener('click', function () {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);
            document.getElementById('langDropdown').classList.remove('show');
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.lang-switcher')) {
            document.getElementById('langDropdown').classList.remove('show');
        }

        if (!e.target.closest('#mobileToggle') && !e.target.closest('#mainNav')) {
            document.getElementById('mainNav').classList.remove('show');
        }
    });

    // Cart modal
    document.getElementById('cartToggle').addEventListener('click', openCart);
    document.getElementById('closeCart').addEventListener('click', closeCart);

    // Filter modal
    document.getElementById('filterToggle')?.addEventListener('click', openFilter);
    document.getElementById('closeFilter')?.addEventListener('click', closeFilter);
    document.getElementById('priceRange')?.addEventListener('input', function () {
        document.getElementById('priceValue').textContent = '$' + this.value;
    });

    // Search
    document.getElementById('searchInput')?.addEventListener('input', filterProducts);
}

function renderPage(page) {
    state.currentPage = page;

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === page) {
            link.classList.add('active');
        }
    });

    // Update breadcrumb
    updateBreadcrumb(page);

    // Render page content
    const mainContent = document.getElementById('mainContent');

    if (page === 'product') {
        mainContent.innerHTML = pageTemplates.product();
        setupProductPage();
    } else {
        mainContent.innerHTML = pageTemplates[page]();

        // Set up page-specific functionality
        if (page === 'collection') {
            setupCollectionPage();
        } else if (page === 'checkout') {
            setupCheckoutPage();
        } else if (page === 'faq') {
            setupFAQPage();
        }
    }

    // Close mobile nav
    document.getElementById('mainNav').classList.remove('show');

    // Scroll to top
    window.scrollTo(0, 0);
}

function updateBreadcrumb(page) {
    const breadcrumbList = document.getElementById('breadcrumbList');
    const pages = {
        home: translate('home'),
        collection: translate('collection'),
        product: state.currentProduct ? state.currentProduct.name : '',
        faq: translate('faq'),
        checkout: translate('checkout'),
        'how-it-works': translate('how-it-works'),
        'delivery-payment': translate('delivery-payment'),
        authenticity: translate('authenticity'),
        about: translate('about'),
        contact: translate('contact')
    };

    let breadcrumbHTML = `<li><a href="#" data-page="home">${pages.home}</a></li>`;

    if (page !== 'home') {
        breadcrumbHTML += `<li><span class="separator">/</span></li>`;
        breadcrumbHTML += `<li>${pages[page] || page}</li>`;
    }

    breadcrumbList.innerHTML = breadcrumbHTML;

    // Add event listeners to breadcrumb links
    breadcrumbList.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            renderPage(page);
        });
    });
}

function toggleTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');

    if (state.theme === 'light') {
        state.theme = 'dark';
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        state.theme = 'light';
        document.documentElement.setAttribute('data-theme', 'light');
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

function setLanguage(lang) {
    state.language = lang;
    document.querySelector('.lang-btn span').textContent = lang.toUpperCase();

    // Re-render current page with new language
    renderPage(state.currentPage);
}

function translate(key) {
    return translations[state.language][key] || key;
}

function loadProducts() {
    // Mock product data
    state.products = [{
            id: 1,
            name: "Midnight Oud",
            price: "$89.99",
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            description: "A mysterious blend of oud, amber, and sandalwood.",
            notes: "oud, amber, sandalwood, patchouli",
            occasion: "evening",
            gender: "unisex"
        },
        {
            id: 2,
            name: "Ocean Breeze",
            price: "$75.50",
            rating: 4.2,
            image: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            description: "Fresh aquatic notes with citrus and sea salt.",
            notes: "citrus, sea salt, musk, marine accord",
            occasion: "daytime",
            gender: "unisex"
        },
        {
            id: 3,
            name: "Velvet Rose",
            price: "$95.00",
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            description: "Luxurious rose with hints of vanilla and peony.",
            notes: "rose, peony, vanilla, amber",
            occasion: "special occasions",
            gender: "women"
        },
        {
            id: 4,
            name: "Woodland Mystique",
            price: "$82.00",
            rating: 4.3,
            image: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            description: "Earthy forest scent with cedar and vetiver.",
            notes: "cedar, vetiver, moss, bergamot",
            occasion: "casual",
            gender: "men"
        },
        {
            id: 5,
            name: "Golden Amber",
            price: "$110.00",
            rating: 4.7,
            image: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            description: "Warm and spicy amber with vanilla and tonka bean.",
            notes: "amber, vanilla, tonka bean, cinnamon",
            occasion: "evening",
            gender: "unisex"
        },
        {
            id: 6,
            name: "Citrus Splash",
            price: "$68.00",
            rating: 4.0,
            image: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
            description: "Zesty citrus blend perfect for summer days.",
            notes: "lemon, bergamot, orange, ginger",
            occasion: "daytime",
            gender: "unisex"
        }
    ];
}

function getProducts() {
    return state.products;
}

function generateProductCards(products) {
    return products.map(product => `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}" class="product-img">
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <div class="product-price">${product.price}</div>
                        <div class="product-rating">
                            ${generateRatingStars(product.rating)}
                        </div>
                        <button class="add-to-cart" data-id="${product.id}">${translate('add-to-cart')}</button>
                        <button class="btn" style="width:100%; margin-top:10px;" onclick="viewProduct(${product.id})">View Details</button>
                    </div>
                </div>
            `).join('');
}

function generateRatingStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

function viewProduct(id) {
    state.currentProduct = state.products.find(p => p.id === id);
    renderPage('product');
}

function setupProductPage() {
    // Thumbnail gallery
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('mainImage');

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function () {
            // Remove active class from all thumbnails
            thumbnails.forEach(t => t.classList.remove('active'));

            // Add active class to clicked thumbnail
            this.classList.add('active');

            // Update main image
            mainImage.src = this.src;
        });
    });

    // Quantity selector
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    const qtyInput = document.getElementById('productQty');

    decreaseBtn?.addEventListener('click', function () {
        let currentQty = parseInt(qtyInput.value);
        if (currentQty > 1) {
            qtyInput.value = currentQty - 1;
        }
    });

    increaseBtn?.addEventListener('click', function () {
        let currentQty = parseInt(qtyInput.value);
        qtyInput.value = currentQty + 1;
    });

    // Add to cart button
    document.querySelector('.add-to-cart')?.addEventListener('click', function () {
        const productId = parseInt(this.getAttribute('data-id'));
        const quantity = parseInt(document.getElementById('productQty').value);
        addToCart(productId, quantity);
    });
}

function setupCollectionPage() {
    // Filter toggle
    document.getElementById('filterToggle')?.addEventListener('click', openFilter);

    // Apply filter button
    document.getElementById('applyFilter')?.addEventListener('click', applyFilters);

    // Search
    document.getElementById('searchInput')?.addEventListener('input', filterProducts);

    // Add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function () {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId, 1);
        });
    });
}

function setupCheckoutPage() {
    updateCheckoutItems();
}

function setupFAQPage() {
    // FAQ toggle
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function () {
            const answer = this.nextElementSibling;
            answer.classList.toggle('show');

            const icon = this.querySelector('i');
            if (answer.classList.contains('show')) {
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
            } else {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
            }
        });
    });
}

function openCart() {
    document.getElementById('cartModal').classList.add('show');
    updateCartModal();
}

function closeCart() {
    document.getElementById('cartModal').classList.remove('show');
}

function openFilter() {
    document.getElementById('filterModal').classList.add('show');
}

function closeFilter() {
    document.getElementById('filterModal').classList.remove('show');
}

function filterProducts() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const products = getProducts();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.notes.toLowerCase().includes(searchTerm)
    );

    const container = document.getElementById('collectionProducts') || document.getElementById('featuredProducts');
    if (container) {
        container.innerHTML = generateProductCards(filtered);

        // Reattach event listeners
        container.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function () {
                const productId = parseInt(this.getAttribute('data-id'));
                addToCart(productId, 1);
            });
        });

        container.querySelectorAll('.btn').forEach(button => {
            if (button.textContent === 'View Details') {
                button.addEventListener('click', function () {
                    const productId = parseInt(this.parentElement.querySelector('.add-to-cart').getAttribute('data-id'));
                    viewProduct(productId);
                });
            }
        });
    }
}

function applyFilters() {
    const price = parseInt(document.getElementById('priceRange').value);
    const gender = document.getElementById('genderFilter').value;
    const type = document.getElementById('typeFilter').value;

    // In a real app, you would filter products based on these criteria
    // For this demo, we'll just show a message
    alert(`Filters applied: Price up to $${price}, Gender: ${gender}, Type: ${type}`);
    closeFilter();
}

function addToCart(productId, quantity) {
    const product = state.products.find(p => p.id === productId);

    if (!product) return;

    // Check if product is already in cart
    const existingItem = state.cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        state.cart.push({
            id: productId,
            name: product.name,
            price: parseFloat(product.price.replace('$', '')),
            image: product.image,
            quantity: quantity
        });
    }

    updateCartCount();

    // Show confirmation
    alert(`${quantity} ${product.name} added to cart!`);

    // Update cart modal if open
    if (document.getElementById('cartModal').classList.contains('show')) {
        updateCartModal();
    }
}

function updateCartCount() {
    const count = state.cart.reduce((total, item) => total + item.quantity, 0);
    document.querySelector('.cart-count').textContent = count;
}

function updateCartModal() {
    const cartItems = document.getElementById('cartItems');
    let total = 0;

    if (state.cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        document.getElementById('cartTotal').textContent = '$0.00';
        return;
    }

    cartItems.innerHTML = state.cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        return `
                    <div class="cart-item">
                        <div class="cart-item-info">
                            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                            <div>
                                <h4>${item.name}</h4>
                                <p>$${item.price.toFixed(2)} × ${item.quantity}</p>
                            </div>
                        </div>
                        <div class="cart-item-actions">
                            <span>$${itemTotal.toFixed(2)}</span>
                            <button class="btn-icon" onclick="removeFromCart(${item.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
    }).join('');

    document.getElementById('cartTotal').textContent = `$${total.toFixed(2)}`;
}

function updateCheckoutItems() {
    const checkoutItems = document.getElementById('checkoutItems');
    let subtotal = 0;

    if (state.cart.length === 0) {
        checkoutItems.innerHTML = '<p>Your cart is empty</p>';
        document.getElementById('subtotal').textContent = '$0.00';
        document.getElementById('checkoutTotal').textContent = '$5.00';
        return;
    }

    checkoutItems.innerHTML = state.cart.map(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        return `
                    <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--border-color);">
                        <div>
                            <span>${item.name} × ${item.quantity}</span>
                        </div>
                        <span>$${itemTotal.toFixed(2)}</span>
                    </div>
                `;
    }).join('');

    const total = subtotal + 5.00;
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;
}

// Make functions available globally for inline event handlers
window.viewProduct = viewProduct;
window.removeFromCart = function (productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    updateCartCount();
    updateCartModal();
};