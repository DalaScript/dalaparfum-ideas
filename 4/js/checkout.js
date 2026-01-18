// js/checkout.js - Complete checkout logic
document.addEventListener('DOMContentLoaded', function () {
    let currentLang = localStorage.getItem('dalaLanguage') || 'ka';

    // DOM Elements
    const deliveryForm = document.getElementById('deliveryForm');
    const nextStepBtn = document.getElementById('nextStepBtn');
    const prevStepBtn = document.getElementById('prevStepBtn');
    const newOrderBtn = document.getElementById('newOrderBtn');
    const copyOrderBtn = document.getElementById('copyOrderBtn');
    const sendOrderBtn = document.getElementById('sendOrderBtn');
    const platformOptions = document.querySelectorAll('.platform-option');
    const selectedPlatformSpan = document.getElementById('selectedPlatform');

    // State
    let selectedPlatform = null;
    let orderCode = generateOrderCode();
    document.getElementById('orderCode').textContent = orderCode;

    // Generate unique order code
    function generateOrderCode() {
        const now = new Date();
        const dateStr = now.getFullYear() +
            String(now.getMonth() + 1).padStart(2, '0') +
            String(now.getDate()).padStart(2, '0');
        const timeStr = String(now.getHours()).padStart(2, '0') +
            String(now.getMinutes()).padStart(2, '0');
        const randomStr = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        return `DP-${dateStr}-${timeStr}-${randomStr}`;
    }

    // Enable/disable next step button based on form validity
    function updateNextButtonState() {
        const form = deliveryForm;
        const isValid = form.checkValidity();
        nextStepBtn.disabled = !isValid;

        // Also check if cart has items
        const cart = JSON.parse(localStorage.getItem('dalaCart')) || [];
        if (cart.length === 0) {
            nextStepBtn.disabled = true;
        }
    }

    // Form validation on input
    deliveryForm.addEventListener('input', updateNextButtonState);

    // Go to next step (Step 1 → Step 2)
    nextStepBtn.addEventListener('click', function () {
        if (!deliveryForm.checkValidity()) {
            deliveryForm.reportValidity();
            return;
        }

        // Get form data
        const formData = {
            fullName: document.getElementById('fullName').value,
            phone: document.getElementById('phone').value,
            city: document.getElementById('city').value,
            address: document.getElementById('address').value,
            notes: document.getElementById('notes').value || 'არ არის'
        };

        // Update review sections
        updateReviewSections(formData);

        // Update order message preview
        updateOrderMessage(formData);

        // Switch to step 2
        document.querySelector('.checkout-step[data-step="1"]').classList.remove('checkout-step--active');
        document.querySelector('.checkout-step[data-step="2"]').classList.add('checkout-step--active');

        deliveryForm.classList.remove('checkout-form__step--active');
        document.getElementById('orderCompleteStep').style.display = 'block';

        // Scroll to top of step
        document.querySelector('.checkout-form').scrollIntoView({
            behavior: 'smooth'
        });
    });

    // Go back to previous step (Step 2 → Step 1)
    prevStepBtn.addEventListener('click', function () {
        document.querySelector('.checkout-step[data-step="2"]').classList.remove('checkout-step--active');
        document.querySelector('.checkout-step[data-step="1"]').classList.add('checkout-step--active');

        document.getElementById('orderCompleteStep').style.display = 'none';
        deliveryForm.classList.add('checkout-form__step--active');
    });

    // Start new order
    newOrderBtn.addEventListener('click', function () {
        // Clear cart
        if (typeof clearCart === 'function') {
            clearCart();
        }

        // Reset form
        deliveryForm.reset();

        // Go back to step 1
        prevStepBtn.click();

        // Generate new order code
        orderCode = generateOrderCode();
        document.getElementById('orderCode').textContent = orderCode;

        // Reset platform selection
        selectedPlatform = null;
        selectedPlatformSpan.textContent = '';
        sendOrderBtn.disabled = true;
        platformOptions.forEach(opt => opt.classList.remove('platform-option--active'));

        // Redirect to products page after a moment
        setTimeout(() => {
            window.location.href = './products.html';
        }, 500);
    });

    // Platform selection
    platformOptions.forEach(option => {
        option.addEventListener('click', function () {
            // Remove active class from all options
            platformOptions.forEach(opt => opt.classList.remove('platform-option--active'));

            // Add active class to clicked option
            this.classList.add('platform-option--active');

            // Update selected platform
            selectedPlatform = this.getAttribute('data-platform');
            selectedPlatformSpan.textContent = selectedPlatform.charAt(0).toUpperCase() + selectedPlatform.slice(1);

            // Enable send button
            sendOrderBtn.disabled = false;

            // Update order message with platform-specific info
            updateOrderMessage();
        });
    });

    // Copy order text to clipboard
    copyOrderBtn.addEventListener('click', function () {
        const orderText = document.getElementById('orderMessage').textContent;

        navigator.clipboard.writeText(orderText).then(() => {
            // Visual feedback
            const originalText = copyOrderBtn.textContent;
            copyOrderBtn.textContent = 'კოპირებულია!';
            copyOrderBtn.classList.add('btn--primary');

            setTimeout(() => {
                copyOrderBtn.textContent = originalText;
                copyOrderBtn.classList.remove('btn--primary');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
            alert('ვერ მოხერხდა კოპირება. გთხოვთ, ხელით დააკოპიროთ ტექსტი.');
        });
    });

    // Send order via selected platform
    sendOrderBtn.addEventListener('click', function () {
        if (!selectedPlatform) {
            alert('გთხოვთ, აირჩიეთ შეკვეთის გაგზავნის მეთოდი.');
            return;
        }

        const orderText = document.getElementById('orderMessage').textContent;

        // Encode the text for URL
        const encodedText = encodeURIComponent(orderText);

        // Platform-specific URLs
        const platformUrls = {
            whatsapp: `https://wa.me/?text=${encodedText}`,
            facebook: `https://www.facebook.com/dialog/send?link=${encodeURIComponent(window.location.origin)}&app_id=YOUR_APP_ID&redirect_uri=${encodeURIComponent(window.location.origin)}&quote=${encodedText}`,
            instagram: `https://www.instagram.com/direct/new/?text=${encodedText}`
        };

        // For now, use a simple WhatsApp URL (you'll need to add your phone number)
        let url;
        if (selectedPlatform === 'whatsapp') {
            // Replace with your WhatsApp number (remove + and spaces)
            const phoneNumber = '995514225222'; // Example: your number
            url = `https://wa.me/${phoneNumber}?text=${encodedText}`;
        } else {
            // For Facebook/Instagram, show alert with instructions
            alert(`გთხოვთ, გადაიმეოროთ შეკვეთის ტექსტი ${selectedPlatform}-ზე:\n\n${orderText}`);
            return;
        }

        // Open in new tab
        window.open(url, '_blank');

        // Show success message
        alert('შეკვეთა წარმატებით გაიგზავნა! ჩვენ მალე დაგიკავშირდებით.');

        // Clear cart after successful order
        if (typeof clearCart === 'function') {
            clearCart();
        }
    });

    // Update review sections with form data
    function updateReviewSections(formData) {
        const cityNames = {
            'tbilisi': 'თბილისი',
            'batumi': 'ბათუმი',
            'kutaisi': 'ქუთაისი',
            'rustavi': 'რუსთავი',
            'gori': 'გორი',
            'zugdidi': 'ზუგდიდი',
            'poti': 'ფოთი',
            'akhaltsikhe': 'ახალციხე',
            'other': 'სხვა'
        };

        // Delivery info
        const deliveryHTML = `
            <p><strong>სახელი/გვარი:</strong> ${formData.fullName}</p>
            <p><strong>ტელეფონი:</strong> ${formData.phone}</p>
            <p><strong>ქალაქი:</strong> ${cityNames[formData.city] || formData.city}</p>
            <p><strong>მისამართი:</strong> ${formData.address}</p>
            ${formData.notes !== 'არ არის' ? `<p><strong>შენიშვნები:</strong> ${formData.notes}</p>` : ''}
        `;
        document.getElementById('reviewDelivery').innerHTML = deliveryHTML;

        // Order summary
        const cart = JSON.parse(localStorage.getItem('dalaCart')) || [];
        let orderHTML = '';
        let total = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            orderHTML += `<p>${item.brand} ${item.name} — ${item.size} ×${item.quantity} = ${itemTotal} GEL</p>`;
        });

        orderHTML += `<p><strong>ჯამი:</strong> ${total} GEL</p>`;
        orderHTML += `<p><strong>მიწოდება:</strong> TBD (ქალაქის მიხედვით)</p>`;
        orderHTML += `<p><strong>სულ:</strong> ${total} GEL (+ delivery)</p>`;

        document.getElementById('reviewOrder').innerHTML = orderHTML;

        // Update total with delivery
        document.getElementById('cartTotalWithDelivery').textContent = total;
    }

    // Generate order message in your specified format
    // In checkout.js - REPLACE the updateOrderMessage function only:
    function updateOrderMessage(formData = null) {
        if (!formData && deliveryForm) {
            // Get form data if not provided
            formData = {
                fullName: document.getElementById('fullName').value,
                phone: document.getElementById('phone').value,
                city: document.getElementById('city').value,
                address: document.getElementById('address').value,
                notes: document.getElementById('notes').value || (currentLang === 'ka' ? 'არ არის' : 'None')
            };
        }

        const cart = JSON.parse(localStorage.getItem('dalaCart')) || [];
        let productsText = '';
        let total = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            productsText += `•⁠  ⁠${item.brand} ${item.name} — ${item.size} ×${item.quantity} = ${itemTotal} GEL\n`;
        });

        // Get translations
        const t = window.getTranslation || (() => '');

        // Build message based on current language
        let message;
        if (currentLang === 'ka') {
            // Georgian message
            message = `შეკვეთა: ${orderCode}
                რეზერვი: 6 საათი

                მომხმარებელი:
                •⁠  ⁠სახელი/გვარი: ${formData.fullName}
                •⁠  ⁠ტელ: ${formData.phone}
                •⁠  ⁠ქალაქი: ${formData.city}
                •⁠  ⁠მისამართი: ${formData.address}

                პროდუქტები:
                ${productsText}
                ჯამი: ${total} GEL
                მიწოდება: TBD (ქალაქის მიხედვით)
                სულ: ${total} GEL (+ delivery)

                გთხოვთ, გადარიცხვაში დანიშნულებაში მიუთითეთ შეკვეთის კოდი:
                ${orderCode}`;
        } else {
            // English message
            const cityName = t(`cities.${formData.city}`) || formData.city;
            message = `Order: ${orderCode}
                Reservation: 6 hours

                Customer:
                •⁠  ⁠Name: ${formData.fullName}
                •⁠  ⁠Phone: ${formData.phone}
                •⁠  ⁠City: ${cityName}
                •⁠  ⁠Address: ${formData.address}

                Products:
                ${productsText}
                Subtotal: ${total} GEL
                Delivery: TBD (based on city)
                Total: ${total} GEL (+ delivery)

                Please specify the order code in the transfer description:
                ${orderCode}`;
        }

        document.getElementById('orderMessage').textContent = message;
    }

    // Initialize
    updateNextButtonState();

    // Check cart on load
    const cart = JSON.parse(localStorage.getItem('dalaCart')) || [];
    if (cart.length === 0) {
        nextStepBtn.disabled = true;
        nextStepBtn.title = 'კალათა ცარიელია';
    }

    // Make functions available globally
    window.updateOrderMessage = updateOrderMessage;
});