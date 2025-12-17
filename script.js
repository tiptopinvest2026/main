// ===========================
// CLOCK WIDGET
// ===========================
function updateClock() {
    const clockElement = document.getElementById('current-time');
    if (clockElement) {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        clockElement.textContent = hours + ':' + minutes + ':' + seconds;
    }
}

// ===========================
// HAMBURGER MENU
// ===========================
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// ===========================
// SMOOTH SCROLL
// ===========================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===========================
// FONT SIZE CONTROL
// ===========================
function initFontSizeControl() {
    const fontSizeBtn = document.getElementById('font-size-btn');
    let currentSize = 1;
    const maxSize = 1.3;
    const step = 0.1;
    
    if (fontSizeBtn) {
        fontSizeBtn.addEventListener('click', function() {
            currentSize += step;
            if (currentSize > maxSize) {
                currentSize = 1;
            }
            document.body.style.fontSize = currentSize + 'rem';
        });
    }
}

// ===========================
// COOKIE BANNER
// ===========================
function initCookieBanner() {
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptAllBtn = document.getElementById('accept-all-cookies');
    const acceptNecessaryBtn = document.getElementById('accept-necessary-cookies');
    const rejectBtn = document.getElementById('reject-cookies');
    
    if (!cookieBanner) return;
    
    const cookieConsent = localStorage.getItem('cookieConsent');
    
    if (!cookieConsent) {
        cookieBanner.style.display = 'block';
    }
    
    if (acceptAllBtn) {
        acceptAllBtn.addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'all');
            cookieBanner.style.display = 'none';
        });
    }
    
    if (acceptNecessaryBtn) {
        acceptNecessaryBtn.addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'necessary');
            cookieBanner.style.display = 'none';
        });
    }
    
    if (rejectBtn) {
        rejectBtn.addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'rejected');
            cookieBanner.style.display = 'none';
        });
    }
}

// ===========================
// SHOPPING CART
// ===========================
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce(function(sum, item) {
        return sum + (item.quantity || 1);
    }, 0);
    
    cartCountElements.forEach(function(element) {
        element.textContent = totalItems;
    });
}

function addToCart(productId, productName, productImage) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const existingItem = cart.find(function(item) {
        return item.id === productId;
    });
    
    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            image: productImage,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Produkt wurde zum Warenkorb hinzugefügt!');
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(function(item) {
        return item.id !== productId;
    });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCartItems();
}

function displayCartItems() {
    const cartItemsContainer = document.querySelector('.cart-items');
    if (!cartItemsContainer) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Ihr Warenkorb ist leer.</p>';
        return;
    }
    
    let html = '';
    cart.forEach(function(item) {
        html += '<div class="cart-item">';
        html += '<img src="' + item.image + '" alt="' + item.name + '" width="80" height="80">';
        html += '<div class="cart-item-info">';
        html += '<h3>' + item.name + '</h3>';
        html += '<p>Menge: ' + item.quantity + '</p>';
        html += '</div>';
        html += '<button class="btn btn-danger remove-from-cart" data-product-id="' + item.id + '">Entfernen</button>';
        html += '</div>';
    });
    
    cartItemsContainer.innerHTML = html;
    
    // Add event listeners to remove buttons
    const removeButtons = cartItemsContainer.querySelectorAll('.remove-from-cart');
    removeButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            removeFromCart(productId);
        });
    });
}

function initCartButtons() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const buyNowButtons = document.querySelectorAll('.buy-now');
    
    addToCartButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            const productName = this.getAttribute('data-product-name');
            const productImage = this.getAttribute('data-product-image');
            addToCart(productId, productName, productImage);
        });
    });
    
    buyNowButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product-id');
            const productName = this.getAttribute('data-product-name');
            const productImage = this.getAttribute('data-product-image');
            addToCart(productId, productName, productImage);
            window.location.href = 'checkout.html';
        });
    });
}

// ===========================
// CONTACT FORM
// ===========================
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('contact-name').value,
                email: document.getElementById('contact-email').value,
                subject: document.getElementById('contact-subject').value,
                message: document.getElementById('contact-message').value
            };
            
            console.log('Contact form submitted:', formData);
            alert('Vielen Dank für Ihre Nachricht! Wir werden uns in Kürze bei Ihnen melden.');
            contactForm.reset();
        });
    }
}

// ===========================
// CHECKOUT FORM
// ===========================
function initCheckoutForm() {
    const checkoutForm = document.getElementById('checkout-form');
    
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                address: document.getElementById('address').value,
                cart: JSON.parse(localStorage.getItem('cart')) || []
            };
            
            console.log('Checkout form submitted:', formData);
            
            // Clear cart
            localStorage.removeItem('cart');
            updateCartCount();
            
            // Redirect to success page
            window.location.href = 'success.html';
        });
    }
}

// ===========================
// INITIALIZATION
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    // Start clock
    updateClock();
    setInterval(updateClock, 1000);
    
    // Initialize all features
    initHamburgerMenu();
    initSmoothScroll();
    initFontSizeControl();
    initCookieBanner();
    initCartButtons();
    initContactForm();
    initCheckoutForm();
    
    // Update cart count on page load
    updateCartCount();
    
    // Display cart items if on cart page
    if (document.querySelector('.cart-items')) {
        displayCartItems();
    }
});
