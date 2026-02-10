// Product data with real Unsplash images
const products = [
    {
        id: 1,
        name: "MacBook Pro 14",
        category: "laptop",
        price: 1999,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400"
    },
    {
        id: 2,
        name: "Dell XPS 13",
        category: "laptop",
        price: 1299,
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400"
    },
    {
        id: 3,
        name: "iPhone 15 Pro",
        category: "phone",
        price: 999,
        image: "https://images.unsplash.com/photo-1592286927505-67d1cdbb9c06?w=400"
    },
    {
        id: 4,
        name: "Samsung Galaxy S24",
        category: "phone",
        price: 899,
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400"
    },
    {
        id: 5,
        name: "Sony WH-1000XM5",
        category: "headphone",
        price: 399,
        image: "https://images.unsplash.com/photo-1545127398-14699f92334b?w=400"
    },
    {
        id: 6,
        name: "AirPods Pro",
        category: "headphone",
        price: 249,
        image: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400"
    },
    {
        id: 7,
        name: "Apple Watch Series 9",
        category: "watch",
        price: 429,
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400"
    },
    {
        id: 8,
        name: "Samsung Galaxy Watch",
        category: "watch",
        price: 349,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 9,
        name: "iPad Air",
        category: "laptop",
        price: 599,
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400"
    },
    {
        id: 10,
        name: "Bose QC45",
        category: "headphone",
        price: 329,
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400"
    }
];

let cart = [];
let filteredProducts = [...products];

// Load products on page load
function loadProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3>${product.name}</h3>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter products
function filterProducts() {
    const category = document.getElementById('category-filter').value;

    if (category === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(p => p.category === category);
    }

    loadProducts();
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
    toggleCart();
}

// Update cart display
function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const totalPrice = document.getElementById('total-price');

    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update total price
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = total;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">$${item.price}</div>
                    <div class="quantity-controls">
                        <button onclick="decreaseQuantity(${item.id})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="increaseQuantity(${item.id})">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `).join('');
    }
}

// Increase quantity
function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity++;
        updateCart();
    }
}

// Decrease quantity
function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item && item.quantity > 1) {
        item.quantity--;
        updateCart();
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Toggle cart sidebar
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    sidebar.classList.toggle('active');
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
    } else {
        alert('Thank you for your order! Total: $' + cart.reduce((sum, item) => sum + (item.price * item.quantity), 0));
        cart = [];
        updateCart();
        toggleCart();
    }
}

// Initialize
window.onload = function () {
    loadProducts();
    updateCart();
};
