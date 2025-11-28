// Sample products data
const products = [
    {
        id: 1,
        name: 'Wireless Headphones',
        price: 79.99,
        description: 'Premium wireless headphones with noise cancellation',
        icon: '🎧'
    },
    {
        id: 2,
        name: 'Smart Watch',
        price: 199.99,
        description: 'Advanced fitness tracking and notifications',
        icon: '⌚'
    },
    {
        id: 3,
        name: 'USB-C Cable',
        price: 12.99,
        description: 'Fast charging and data transfer cable',
        icon: '🔌'
    },
    {
        id: 4,
        name: 'Laptop Stand',
        price: 29.99,
        description: 'Ergonomic aluminum laptop stand',
        icon: '💻'
    },
    {
        id: 5,
        name: 'Phone Case',
        price: 19.99,
        description: 'Protective case with premium materials',
        icon: '📱'
    },
    {
        id: 6,
        name: 'Power Bank',
        price: 39.99,
        description: '20000mAh portable charger with fast charging',
        icon: '🔋'
    },
    {
        id: 7,
        name: 'Screen Protector',
        price: 9.99,
        description: 'Tempered glass screen protector',
        icon: '🛡️'
    },
    {
        id: 8,
        name: 'Webcam',
        price: 59.99,
        description: '1080p HD webcam with microphone',
        icon: '📷'
    }
];

// Shopping cart array
let cart = [];

// DOM elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const continueShopping = document.getElementById('continueShopping');
const checkoutBtn = document.getElementById('checkoutBtn');

// Initialize the website
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    loadCartFromStorage();
    updateCartUI();
});

// Render products to the grid
function renderProducts() {
    productsGrid.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                </div>
            </div>
        `;

        const addBtn = productCard.querySelector('.add-to-cart-btn');
        addBtn.addEventListener('click', () => addToCart(product));

        productsGrid.appendChild(productCard);
    });
}

// Add product to cart
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartUI();
    showAddedFeedback();
}

// Update cart UI
function updateCartUI() {
    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
    renderCartItems();
    updateCartSummary();
}

// Render cart items in modal
function renderCartItems() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;
        return;
    }

    cartItemsContainer.innerHTML = '';

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn minus-btn" data-id="${item.id}">−</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn plus-btn" data-id="${item.id}">+</button>
            </div>
            <button class="remove-btn" data-id="${item.id}">Remove</button>
        `;

        const minusBtn = cartItem.querySelector('.minus-btn');
        const plusBtn = cartItem.querySelector('.plus-btn');
        const removeBtn = cartItem.querySelector('.remove-btn');

        minusBtn.addEventListener('click', () => decreaseQuantity(item.id));
        plusBtn.addEventListener('click', () => increaseQuantity(item.id));
        removeBtn.addEventListener('click', () => removeFromCart(item.id));

        cartItemsContainer.appendChild(cartItem);
    });
}

// Increase item quantity
function increaseQuantity(productId) {
    const item = cart.find(product => product.id === productId);
    if (item) {
        item.quantity += 1;
        saveCartToStorage();
        updateCartUI();
    }
}

// Decrease item quantity
function decreaseQuantity(productId) {
    const item = cart.find(product => product.id === productId);
    if (item && item.quantity > 1) {
        item.quantity -= 1;
        saveCartToStorage();
        updateCartUI();
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Show feedback when item is added
function showAddedFeedback() {
    // Visual feedback can be added here (toast notification, etc.)
    console.log('Item added to cart!');
}

// Cart modal controls
cartBtn.addEventListener('click', () => {
    cartModal.classList.add('active');
});

closeCartBtn.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

continueShopping.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

// Checkout functionality
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxAmount = total * 0.1;
    const finalTotal = total + taxAmount;

    alert(`Thank you for your purchase!\n\nOrder Summary:\nSubtotal: $${total.toFixed(2)}\nTax: $${taxAmount.toFixed(2)}\nTotal: $${finalTotal.toFixed(2)}\n\nYour order has been placed successfully!`);

    cart = [];
    saveCartToStorage();
    updateCartUI();
    cartModal.classList.remove('active');
});

// Save cart to local storage
function saveCartToStorage() {
    localStorage.setItem('ecommerceCart', JSON.stringify(cart));
}

// Load cart from local storage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('ecommerceCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Smooth scrolling for navigation links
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
