// 1. DATABASE OF PRODUCTS
const products = [
    { id: 1, title: "Wireless Noise Cancelling Headphones", price: 2999, category: "Electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id: 2, title: "Smart Watch Series 7 with Fitness Tracker", price: 4499, category: "Electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { id: 3, title: "Ergonomic Mechanical Gaming Keyboard", price: 1599, category: "Electronics", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" },
    { id: 4, title: "Running Shoes - Sports Edition", price: 2499, category: "Fashion", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { id: 5, title: "Stainless Steel Insulated Water Bottle", price: 899, category: "Home", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500" },
    { id: 6, title: "Minimalist Leather Wallet for Men", price: 699, category: "Fashion", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500" },
    { id: 7, title: "Premium Roast Coffee Beans (1kg)", price: 1200, category: "Grocery", image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500" },
    { id: 8, title: "Professional Studio Condenser Microphone", price: 3499, category: "Electronics", image: "https://images.unsplash.com/photo-1590608897129-79da98d15969?w=500" }
];

// 2. STATE LOGIC WITH PERSISTENCE
// Reads data out of localStorage on application launch so cart is never cleared on reset
let cart = JSON.parse(localStorage.getItem('amazon_cart')) || [];
let currentView = 'home'; 
let activeProductId = null;
let searchQuery = "";

// 3. ROUTER / VIEW ENGINE
function navigateTo(view, productId = null) {
    currentView = view;
    activeProductId = productId;
    render();
    window.scrollTo(0, 0);
}

// 4. PERSISTENT FUNCTIONALITIES
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        saveCartToStorage();
        alert(`${product.title} has been added to your cart!`);
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCartToStorage();
    render(); 
}

function saveCartToStorage() {
    localStorage.setItem('amazon_cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    document.getElementById('cart-count').innerText = cart.length;
}

function handleSearch() {
    const input = document.getElementById('search-input');
    searchQuery = input.value.toLowerCase();
    navigateTo('home');
}

// Bind Enter Key directly to search input bar field element functionality
document.addEventListener('DOMContentLoaded', () => {
    const searchField = document.getElementById('search-input');
    if(searchField) {
        searchField.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }
    updateCartCount(); // Synergize counter badge UI state on application instantiation bootup
});

// 5. HTML VIEW GENERATORS
function renderHome() {
    const filteredProducts = products.filter(product => 
        product.title.toLowerCase().includes(searchQuery) || 
        product.category.toLowerCase().includes(searchQuery)
    );

    let productCardsHtml = "";
    filteredProducts.forEach(product => {
        productCardsHtml += `
            <div class="box" onclick="navigateTo('detail', ${product.id})">
                <div class="box-content">
                    <h2>${product.title.substring(0, 45)}...</h2>
                    <div class="box-img" style="background-image: url('${product.image}');"></div>
                    <p style="font-weight:bold; color:#111;">₹${product.price}</p>
                    <p style="margin-top:5px;">See product options</p>
                </div>
            </div>
        `;
    });

    if(filteredProducts.length === 0) {
        productCardsHtml = `<div style="padding: 60px; font-size:1.2rem; width:100%; text-align:center;">No products match your search query: "${searchQuery}".</div>`;
    }

    return `
        <div class="hero-section">
            <div class="hero-msg">
                <p>You are on amazon.com. You can also shop on Amazon India for millions of products with fast local delivery. <a>Click here to go to amazon.in</a></p>
            </div>
        </div>
        <div class="shop-section">
            ${productCardsHtml}
        </div>
    `;
}

function renderProductDetail() {
    const product = products.find(p => p.id === activeProductId);
    if (!product) return `<p>Product data error.</p>`;

    return `
        <div class="product-detail-container">
            <div class="product-detail-img" style="background-image: url('${product.image}');"></div>
            <div class="product-detail-info">
                <h1>${product.title}</h1>
                <p style="color:#007185; cursor:pointer;">Visit the Official Store hub</p>
                <div class="price-tag">₹${product.price}</div>
                <p style="margin-bottom:20px;"><strong>Category Flag:</strong> ${product.category}</p>
                <p style="margin-bottom:30px; line-height:1.5;">This premium item includes local fulfillment options, priority warranty configurations, and compatibility protections directly authorized by factory specifications.</p>
                <button class="btn-amazon" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="btn-amazon" style="background-color: #ffa41c; margin-left:10px;" onclick="addToCart(${product.id}); navigateTo('cart');">Buy Now</button>
            </div>
        </div>
    `;
}

function renderCart() {
    if (cart.length === 0) {
        return `
            <div class="cart-container">
                <h2>Your Shopping Cart is empty.</h2>
                <p onclick="navigateTo('home')" style="color:#007185; cursor:pointer; margin-top:10px;">Return to homepage marketplace</p>
            </div>
        `;
    }

    let cartItemsHtml = "";
    let total = 0;
    
    cart.forEach((item, index) => {
        total += item.price;
        cartItemsHtml += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}">
                <div class="cart-item-details">
                    <h3>${item.title}</h3>
                    <p style="color: green; font-size:0.85rem; margin-top:4px;">In Stock & Free Shipping Eligible</p>
                    <button class="btn-amazon" style="padding: 4px 12px; font-size:0.8rem; margin-top:10px;" onclick="removeFromCart(${index})">Delete Item</button>
                </div>
                <div style="font-weight: bold; font-size:1.1rem; color:#b12704;">₹${item.price}</div>
            </div>
        `;
    });

    return `
        <div class="cart-container">
            <h2>Shopping Cart Ledger</h2>
            ${cartItemsHtml}
            <div class="cart-total">Subtotal (${cart.length} items): ₹${total}</div>
            <div style="text-align: right; margin-top: 15px;">
                <button class="btn-amazon" style="background-color:#ffd814; padding:12px 30px;" onclick="alert('Checkout process simulation verified!')">Proceed to Final Checkout</button>
            </div>
        </div>
    `;
}

// 6. MAIN RENDER CONTROLLER
function render() {
    const mainContent = document.getElementById('main-content');
    if (currentView === 'home') {
        mainContent.innerHTML = renderHome();
    } else if (currentView === 'detail') {
        mainContent.innerHTML = renderProductDetail();
    } else if (currentView === 'cart') {
        mainContent.innerHTML = renderCart();
    }
}

// Initialize application state view on boot 
render();