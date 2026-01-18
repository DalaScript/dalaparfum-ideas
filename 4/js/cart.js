// js/cart.js - Complete cart system
let cart = JSON.parse(localStorage.getItem('dalaCart')) || [];

// Add item to cart
function addToCart(productItem) {
    // Check if item already exists in cart with same size
    const existingIndex = cart.findIndex(item =>
        item.id === productItem.id && item.size === productItem.size
    );

    if (existingIndex > -1) {
        // Update quantity if item exists
        cart[existingIndex].quantity += 1;
    } else {
        // Add new item with quantity 1
        cart.push({
            ...productItem,
            quantity: 1,
            cartId: Date.now() + Math.random() // Unique ID for cart item
        });
    }

    saveCart();
    updateCartCount();
    showCartNotification('პროდუქტი დამატებულია კალათაში!');
}

// Remove item from cart
function removeFromCart(cartId) {
    cart = cart.filter(item => item.cartId !== cartId);
    saveCart();
    updateCartCount();
    updateCartDisplay(); // Only on checkout page
}

// Update item quantity
function updateQuantity(cartId, newQuantity) {
    const item = cart.find(item => item.cartId === cartId);
    if (item) {
        if (newQuantity < 1) {
            removeFromCart(cartId);
        } else {
            item.quantity = newQuantity;
            saveCart();
            updateCartDisplay(); // Only on checkout page
        }
    }
}

// Clear entire cart
function clearCart() {
    cart = [];
    saveCart();
    updateCartCount();
    updateCartDisplay(); // Only on checkout page
}

// Get cart total price
function getCartTotal() {
    return cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}

// Get cart item count (for badge)
function getCartItemCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('dalaCart', JSON.stringify(cart));
}

// Update cart count badge
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const count = getCartItemCount();
        cartCount.textContent = count;
        cartCount.style.display = count > 0 ? 'flex' : 'none';
    }
}

// Show temporary notification
function showCartNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: var(--color-accent);
        color: white;
        padding: 12px 20px;
        border-radius: 6px;
        z-index: 2000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Update cart display on checkout page
function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');
    const cartEmptyElement = document.getElementById('cartEmpty');
    const cartNotEmptyElement = document.getElementById('cartNotEmpty');

    if (!cartItemsContainer) return; // Only on checkout page

    if (cart.length === 0) {
        if (cartEmptyElement) cartEmptyElement.style.display = 'block';
        if (cartNotEmptyElement) cartNotEmptyElement.style.display = 'none';
        return;
    }

    // Show cart items
    if (cartEmptyElement) cartEmptyElement.style.display = 'none';
    if (cartNotEmptyElement) cartNotEmptyElement.style.display = 'block';

    // Generate cart items HTML
    let html = '';
    cart.forEach(item => {
        html += `
        <div class="cart-item" data-cart-id="${item.cartId}">
            <div class="cart-item__info">
                <h4 class="cart-item__name">${item.brand} ${item.name}</h4>
                <p class="cart-item__size">${item.size}</p>
            </div>
            <div class="cart-item__controls">
                <div class="quantity-selector">
                    <button class="quantity-selector__btn" onclick="window.updateQuantity('${item.cartId}', ${item.quantity - 1})">-</button>
                    <span class="quantity-selector__value">${item.quantity}</span>
                    <button class="quantity-selector__btn" onclick="window.updateQuantity('${item.cartId}', ${item.quantity + 1})">+</button>
                </div>
                <div class="cart-item__price">${item.price * item.quantity} GEL</div>
                <button class="cart-item__remove" onclick="window.removeFromCart('${item.cartId}')">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
        </div>
        `;
    });

    cartItemsContainer.innerHTML = html;

    // Update total
    if (cartTotalElement) {
        cartTotalElement.textContent = getCartTotal();
    }
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', function () {
    updateCartCount();
    updateCartDisplay(); // Will only run on checkout page

    // Make functions available globally for onclick handlers
    window.removeFromCart = removeFromCart;
    window.updateQuantity = updateQuantity;
});

// Export cart for checkout page
window.getCart = () => cart;
window.getCartTotal = getCartTotal;
window.clearCart = clearCart;