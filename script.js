// Product data
const products = [
    { id: 1, name: 'Wireless Headphones', price: 199, category: 'audio', image: 'https://via.placeholder.com/300x200?text=Headphones' },
    { id: 2, name: 'Smartphone', price: 699, category: 'mobile', image: 'https://via.placeholder.com/300x200?text=Smartphone' },
    { id: 3, name: 'Laptop', price: 1299, category: 'computer', image: 'https://via.placeholder.com/300x200?text=Laptop' },
    { id: 4, name: 'Tablet', price: 499, category: 'mobile', image: 'https://via.placeholder.com/300x200?text=Tablet' },
    { id: 5, name: 'Smartwatch', price: 299, category: 'accessories', image: 'https://via.placeholder.com/300x200?text=Smartwatch' },
    { id: 6, name: 'Digital Camera', price: 799, category: 'other', image: 'https://via.placeholder.com/300x200?text=Camera' },
    { id: 7, name: 'Bluetooth Speaker', price: 149, category: 'audio', image: 'https://via.placeholder.com/300x200?text=Speaker' },
    { id: 8, name: 'Mechanical Keyboard', price: 179, category: 'accessories', image: 'https://via.placeholder.com/300x200?text=Keyboard' },
    { id: 9, name: 'Wireless Mouse', price: 79, category: 'accessories', image: 'https://via.placeholder.com/300x200?text=Mouse' },
    { id: 10, name: 'Monitor', price: 349, category: 'computer', image: 'https://via.placeholder.com/300x200?text=Monitor' },
    { id: 11, name: 'Printer', price: 249, category: 'other', image: 'https://via.placeholder.com/300x200?text=Printer' },
    { id: 12, name: 'Router', price: 129, category: 'other', image: 'https://via.placeholder.com/300x200?text=Router' },
];

let cart = [];
let filteredProducts = [...products];

// DOM elements
const productsGrid = document.getElementById('products-grid');
const categoryFilter = document.getElementById('category-filter');
const priceFilter = document.getElementById('price-filter');
const priceValue = document.getElementById('price-value');
const cartLink = document.getElementById('cart-link');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const closeBtn = document.querySelector('.close');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
    updateCartCount();
});

// Setup event listeners
function setupEventListeners() {
    categoryFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('input', updatePriceFilter);
    cartLink.addEventListener('click', openCart);
    closeBtn.addEventListener('click', closeCart);
    checkoutBtn.addEventListener('click', checkout);
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) closeCart();
    });
}

// Render products
function renderProducts() {
    productsGrid.innerHTML = '';
    filteredProducts.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.style.animationDelay = `${index * 0.1}s`;
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">$${product.price}</p>
                <button class="btn-secondary add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });

    // Add event listeners to add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', addToCart);
    });
}

// Filter products
function filterProducts() {
    const category = categoryFilter.value;
    const maxPrice = parseInt(priceFilter.value);

    filteredProducts = products.filter(product => {
        const categoryMatch = category === 'all' || product.category === category;
        const priceMatch = product.price <= maxPrice;
        return categoryMatch && priceMatch;
    });

    renderProducts();
}

// Update price filter display
function updatePriceFilter() {
    priceValue.textContent = `$${priceFilter.value}`;
    filterProducts();
}

// Add to cart
function addToCart(e) {
    const productId = parseInt(e.target.dataset.id);
    const product = products.find(p => p.id === productId);

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    animateAddToCart(e.target);
}

// Animate add to cart
function animateAddToCart(button) {
    button.textContent = 'Added!';
    button.style.background = '#28a745';
    setTimeout(() => {
        button.textContent = 'Add to Cart';
        button.style.background = '#007aff';
    }, 1000);
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Open cart modal
function openCart() {
    renderCart();
    cartModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close cart modal
function closeCart() {
    cartModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Render cart
function renderCart() {
    cartItems.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
    } else {
        cart.forEach(item => {
            total += item.price * item.quantity;
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div>
                    <h4>${item.name}</h4>
                    <p>$${item.price} x ${item.quantity}</p>
                </div>
                <button class="remove-item" data-id="${item.id}">Remove</button>
            `;
            cartItems.appendChild(cartItem);
        });

        // Add event listeners to remove buttons
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', removeFromCart);
        });
    }

    cartTotal.textContent = total.toFixed(2);
}

// Remove from cart
function removeFromCart(e) {
    const productId = parseInt(e.target.dataset.id);
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
}

// Checkout
function checkout() {
    alert('Thank you for your purchase! This is a demo, no real transaction occurred.');
    cart = [];
    updateCartCount();
    closeCart();
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe product cards
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.querySelectorAll('.product-card').forEach(card => {
            observer.observe(card);
        });
    }, 100);
});