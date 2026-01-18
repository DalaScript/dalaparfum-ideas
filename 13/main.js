// Page navigation functionality
function showPage(pageId) {
    // Hide all pages
    document.getElementById('home-page').style.display = 'none';
    document.getElementById('shop-page').style.display = 'none';
    document.getElementById('collections-page').style.display = 'none';
    document.getElementById('about-page').style.display = 'none';
    document.getElementById('contact-page').style.display = 'none';

    // Show selected page
    document.getElementById(pageId + '-page').style.display = 'block';

    // Update active navigation link
    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('active');
    });

    // Find and activate the correct nav link
    const navLinks = document.querySelectorAll('nav a');
    for (let link of navLinks) {
        if (link.textContent.toLowerCase() === pageId ||
            (pageId === 'home' && link.textContent === 'Home')) {
            link.classList.add('active');
            break;
        }
    }

    // Scroll to top
    window.scrollTo(0, 0);

    return false;
}

// Smooth scrolling for category links
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    window.scrollTo({
        top: section.offsetTop - 100,
        behavior: 'smooth'
    });

    // Update active category link
    document.querySelectorAll('.category-link').forEach(link => {
        link.classList.remove('active');
    });

    // Find and activate the clicked category link
    document.querySelectorAll('.category-link').forEach(link => {
        if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
        }
    });

    return false;
}

// Add hover effect to product cards
document.querySelectorAll('article.product').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-10px)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// Handle contact form submission
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
});

// Handle search form
document.querySelector('.search-box button').addEventListener('click', function () {
    const searchTerm = document.querySelector('.search-box input').value;
    if (searchTerm.trim()) {
        alert(`Searching for: ${searchTerm}`);
    }
});