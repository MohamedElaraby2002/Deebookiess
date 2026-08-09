/* ==========================================================================
   1. CLIENT-SIDE PRODUCT DATA STORE
   ========================================================================== */
const products = [
    {
        id: "1",
        name: "Classic Chocolate Chip",
        price: 1.00,
        description: "Freshly baked classic warm cookie loaded with rich semi-sweet chocolate chips.",
        rating: 4.9,
        isBestSeller: true,
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "2",
        name: "Double Chocolate Melt",
        price: 1.00,
        description: "Rich cocoa dough stuffed with a gooey melted Nutella chocolate center.",
        rating: 5.0,
        isBestSeller: true,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "3",
        name: "Salted Caramel Pecan",
        price: 1.00,
        description: "Artisanal cookie with buttery caramel drips and crunchy toasted pecans.",
        rating: 4.8,
        isBestSeller: true,
        image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "4",
        name: "White Chocolate Cranberry",
        price: 1.00,
        description: "Sweet white chocolate chunks paired with tangy golden cranberries.",
        rating: 4.9,
        isBestSeller: true,
        image: "https://images.unsplash.com/photo-1548365328-8c6db3220e4c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "5",
        name: "Classic Cookie (Set of 10)",
        price: 10.00,
        description: "Ten freshly baked classic cookies. Pure bliss packed for sharing with family.",
        rating: 4.9,
        isBestSeller: false,
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "6",
        name: "Cinnamon Cookie (Set of 10)",
        price: 10.00,
        description: "Ten cinnamon-kissed cookies topped with delicate cinnamon sugar sprinkle.",
        rating: 4.7,
        isBestSeller: false,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "7",
        name: "Mix Cookie (Set of 10)",
        price: 10.00,
        description: "Ten cookies featuring a perfectly balanced blend of dark & white chocolate chips.",
        rating: 4.9,
        isBestSeller: false,
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "8",
        name: "Coffee Cookie (Set of 10)",
        price: 10.00,
        description: "Infused with smooth espresso artisanal coffee notes to wake up your taste buds.",
        rating: 4.8,
        isBestSeller: false,
        image: "https://images.unsplash.com/photo-1516919549054-e08258825f80?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "9",
        name: "Oat Cookie (Set of 10)",
        price: 10.00,
        description: "Ten hearty oat cookies spiced with cinnamon and rich dark chocolate chips.",
        rating: 4.6,
        isBestSeller: false,
        image: "https://images.unsplash.com/photo-1618923850107-d1a234d7a73a?auto=format&fit=crop&w=600&q=80"
    }
];

/* ==========================================================================
   2. LOCAL STORAGE CART MEMORY MANAGEMENT
   ========================================================================== */
let cart = JSON.parse(localStorage.getItem('deebookiess_cart')) || [];

function saveCart() {
    localStorage.setItem('deebookiess_cart', JSON.stringify(cart));
    updateCartUI();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    triggerBadgeAnimation();
    toggleCartDrawer(true);
}

function updateQuantity(productId, change) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += change;
        if (cartItem.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }
    }
    saveCart();
}

function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const container = document.getElementById('cartItemsContainer');
    const totalDisplay = document.getElementById('cartTotalDisplay');

    // Total Count Badge
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.innerText = totalCount;

    // Render Empty State
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart-msg">
                <i class="fa-solid fa-cookie-bite" style="font-size: 48px; opacity: 0.3; margin-bottom: 12px;"></i>
                <p>Your cookie bag is empty.</p>
            </div>
        `;
        totalDisplay.innerText = '$0.00';
        return;
    }

    // Render Cart Items
    let total = 0;
    container.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="qty-controls">
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    totalDisplay.innerText = `$${total.toFixed(2)}`;
}

function triggerBadgeAnimation() {
    const badge = document.getElementById('cartBadge');
    badge.classList.add('pop-anim');
    setTimeout(() => badge.classList.remove('pop-anim'), 400);
}

/* ==========================================================================
   3. NO-BACKEND WHATSAPP DIRECT ORDERING
   ========================================================================== */
function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert("Your cart is empty! Add some cookies first.");
        return;
    }

    const phoneNumber = "201234567890"; // Bakery Phone Number
    let orderMsg = " Hello Deebookiess! I'd like to place a fresh order:\n\n";

    let total = 0;
    cart.forEach((item, idx) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        orderMsg += `${idx + 1}. *${item.name}* x${item.quantity} — $${itemTotal.toFixed(2)}\n`;
    });

    orderMsg += `\n *Total Amount:* $${total.toFixed(2)}`;
    orderMsg += `\n\n Please confirm delivery time!`;

    const encodedMsg = encodeURIComponent(orderMsg);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMsg}`, '_blank');
}

/* ==========================================================================
   4. DYNAMIC RENDER & CONTROLS
   ========================================================================== */
function renderProducts(searchQuery = '') {
    const bestSellersGrid = document.getElementById('bestSellersGrid');
    const allProductsGrid = document.getElementById('allProductsGrid');

    const filtered = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

    const createCardHTML = (product) => `
        <div class="product-card">
            ${product.isBestSeller ? `<span class="best-seller-badge">Best Seller</span>` : ''}
            <div class="product-img-wrapper">
                <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy">
            </div>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-desc">${product.description}</p>
            <div class="product-rating">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <span>(${product.rating})</span>
            </div>
            <div class="product-footer">
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <button class="btn-add-cart" onclick="addToCart('${product.id}')">Add To Cart</button>
            </div>
        </div>
    `;

    if (bestSellersGrid) {
        bestSellersGrid.innerHTML = products.filter(p => p.isBestSeller).map(createCardHTML).join('');
    }

    if (allProductsGrid) {
        allProductsGrid.innerHTML = filtered.map(createCardHTML).join('');
    }
}

function handleSearch() {
    const query = document.getElementById('searchInput').value;
    renderProducts(query);
}

function switchPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));

    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
    }

    const links = document.querySelectorAll('.nav-link');
    if (pageId === 'home') links[0]?.classList.add('active');
    if (pageId === 'cookies') links[1]?.classList.add('active');
    if (pageId === 'contact') links[2]?.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleCartDrawer(forceOpen = false) {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');

    if (forceOpen || !drawer.classList.contains('active')) {
        drawer.classList.add('active');
        overlay.classList.add('active');
    } else {
        drawer.classList.remove('active');
        overlay.classList.remove('active');
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    alert("Thank you for reaching out! Your message has been sent successfully.");
    document.getElementById('contactForm').reset();
}

// Initialize on document ready
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});