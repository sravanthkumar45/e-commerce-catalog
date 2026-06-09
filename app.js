// Target HTML Elements
const productsGrid = document.getElementById('products-grid');
const cartItemsContainer = document.getElementById('cart-items');
const totalAmountSpan = document.getElementById('total-amount');

// Search & Nav Elements
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const marketTitle = document.getElementById('market-title');
const logoBtn = document.getElementById('logo-btn');

// Login Modal Elements
const loginModal = document.getElementById('login-modal');
const loginNavBtn = document.getElementById('login-nav-btn');
const closeModal = document.getElementById('close-modal');
const loginForm = document.getElementById('login-form');
const userStatusText = document.getElementById('user-status-text');

// ==========================================================
// CENTRAL CORE DATASOURCE CATALOG
// ==========================================================
const fallbackProducts = [
    { id: 1, name: "Samsung Galaxy S25 5G (Onyx Black, 128GB)", price: 56999, image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&q=80" },
    { id: 2, name: "Apple iPhone 16 (Teal, 128GB)", price: 58900, image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&q=80" },
    { id: 3, name: "OnePlus Nord CE 4 5G (Celadon Marble, 8GB RAM)", price: 24999, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&q=80" },
    { id: 4, name: "Redmi Note 14 Pro+ 5G (Spectre Blue, 256GB)", price: 26489, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80" },
    { id: 5, name: "OnePlus Nord Buds 3r TWS Earbuds (Ash Black)", price: 1820, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80" },
    { id: 6, name: "Sony WH-1000XM5 Wireless ANC Headphones (Silver)", price: 29990, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" },
    { id: 7, name: "boAt BassHeads 100 in-Ear Wired Earphones with Mic", price: 349, image: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=500&q=80" },
    { id: 8, name: "JBL Flip 6 Portable Bluetooth Speaker (Waterproof)", price: 9999, image: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=500&q=80" },
    { id: 9, name: "Fire-Boltt Phoenix Smartwatch with Bluetooth Calling", price: 1299, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80" },
    { id: 10, name: "Apple Watch SE (2nd Gen) [GPS 44mm] Smartwatch", price: 29900, image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&q=80" },
    { id: 11, name: "Xiaomi Power Bank 4i 20000mAh 33W Fast Charging", price: 2067, image: "https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?w=500&q=80" },
    { id: 12, name: "Samsung Original 25W Type-C Super Fast Adaptor", price: 720, image: "https://images.unsplash.com/photo-1622445262465-2481c4574875?w=500&q=80" },
    { id: 13, name: "Logitech G304 Light-Speed Wireless Gaming Mouse", price: 2995, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80" },
    { id: 14, name: "Safari Omega 30L Spacious Laptop Backpack", price: 635, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80" },
    { id: 15, name: "HP Keyboard and Mouse Wireless Combo (Warm White)", price: 1499, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80" },
    { id: 16, name: "SanDisk Ultra 64GB MicroSDXC UHS-I Memory Card", price: 489, image: "https://images.unsplash.com/photo-1558486012-817176f84c6d?w=500&q=80" }
];

let localCart = [];

function formatINR(amount) {
    return new Intl.NumberFormat('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

// ==========================================================
// SEARCH IMPLEMENTATION CONTROLLER
// ==========================================================
function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    
    if (query === "") {
        marketTitle.innerText = "Today's Trending Deals";
        renderProducts(fallbackProducts);
        return;
    }

    // Filter array dataset matching either the name brand or properties
    const filtered = fallbackProducts.filter(product => 
        product.name.toLowerCase().includes(query)
    );

    marketTitle.innerText = `Search Results for "${searchInput.value}" (${filtered.length} found)`;
    
    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--muted-text);">
                <i class="fa-solid fa-magnifying-glass" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <p style="font-size: 1.1rem; font-weight:500;">No products match your search details.</p>
                <small>Check spelling or try lookups for 'iPhone', 'OnePlus', 'boAt' or 'Watch'.</small>
            </div>`;
    } else {
        renderProducts(filtered);
    }
}

// Search Event Listeners
searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') performSearch();
});
logoBtn.addEventListener('click', () => {
    searchInput.value = "";
    marketTitle.innerText = "Today's Trending Deals";
    renderProducts(fallbackProducts);
});

// ==========================================================
// LOGIN MODAL FUNCTIONALITY
// ==========================================================
loginNavBtn.addEventListener('click', () => {
    loginModal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
    loginModal.style.display = 'none';
});

// Close modal if user clicks outside card overlay
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.style.display = 'none';
    }
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    
    // Split user handle from email prefix
    const username = email.split('@')[0];
    
    // Update interface dynamically to match verified profiles
    userStatusText.innerText = `Hi, ${username.charAt(0).toUpperCase() + username.slice(1)}`;
    loginModal.style.display = 'none';
    
    alert(`Welcome back, ${username}! You have successfully signed in.`);
});

// ==========================================================
// PRODUCT CORE COMPONENT LAYOUT GENERATION
// ==========================================================
function renderProducts(products) {
    if (!productsGrid) return;
    productsGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="img-container">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">₹${formatINR(product.price)}</p>
                <button class="btn-add" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

function renderCart(cart) {
    if (!cartItemsContainer || !totalAmountSpan) return;
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-message">Your cart is currently empty.</p>';
        totalAmountSpan.innerText = '0.00';
        return;
    }

    let grandTotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        grandTotal += itemTotal;

        const cartItemRow = document.createElement('div');
        cartItemRow.className = 'cart-item';
        cartItemRow.innerHTML = `
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <small>₹${formatINR(item.price)} x ${item.quantity} = <strong>₹${formatINR(itemTotal)}</strong></small>
                <div class="quantity-controls">
                    <button class="btn-qty" data-id="${item.id}" data-action="decrement">-</button>
                    <span>${item.quantity}</span>
                    <button class="btn-qty" data-id="${item.id}" data-action="increment">+</button>
                    <button class="btn-remove" data-id="${item.id}" data-action="delete">Remove</button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(cartItemRow);
    });

    totalAmountSpan.innerText = formatINR(grandTotal);
}

function addToCart(productId) {
    const existingItem = localCart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        const product = fallbackProducts.find(p => p.id === productId);
        if (product) localCart.push({ ...product, quantity: 1 });
    }
    renderCart(localCart);
}

function updateQuantity(productId, action) {
    const itemIndex = localCart.findIndex(item => item.id === productId);
    if (itemIndex > -1) {
        if (action === 'increment') {
            localCart[itemIndex].quantity += 1;
        } else if (action === 'decrement') {
            localCart[itemIndex].quantity -= 1;
            if (localCart[itemIndex].quantity <= 0) action = 'delete';
        }
        if (action === 'delete') {
            localCart.splice(itemIndex, 1);
        }
    }
    renderCart(localCart);
}

// Click Trigger Capture Delegation Engine
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-add')) {
        const id = parseInt(e.target.getAttribute('data-id'));
        addToCart(id);
    }
    if (e.target.classList.contains('btn-qty') || e.target.classList.contains('btn-remove')) {
        const id = parseInt(e.target.getAttribute('data-id'));
        const action = e.target.getAttribute('data-action');
        updateQuantity(id, action);
    }
});

// Initialize Layout Rendering pipeline
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(fallbackProducts);
    renderCart(localCart);
});