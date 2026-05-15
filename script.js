// ==========================================
// FASHION STORE - JAVASCRIPT
// ==========================================

// ==========================================
// DATA MANAGEMENT
// ==========================================

// Sample Products Data
const products = [
    {
        id: 1,
        code: 'P001',
        name: 'เสื้อยืดคอวี',
        category: 'เสื้อ',
        price: 299,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80',
        rating: 4.5,
        sold: 156
    },
    {
        id: 2,
        code: 'P002',
        name: 'เสื้อเชิ้ตขาว',
        category: 'เสื้อ',
        price: 599,
        image: 'https://images.unsplash.com/photo-1596755094514-f87e32f85e23?w=500&q=80',
        rating: 4.8,
        sold: 89
    },
    {
        id: 3,
        code: 'P003',
        name: 'กางเกงยีนส์',
        category: 'กางเกง',
        price: 799,
        image: 'https://images.unsplash.com/photo-1542272604-780213192063?w=500&q=80',
        rating: 4.6,
        sold: 203
    },
    {
        id: 4,
        code: 'P004',
        name: 'กางเกงขาสั้น',
        category: 'กางเกง',
        price: 349,
        image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&q=80',
        rating: 4.3,
        sold: 67
    },
    {
        id: 5,
        code: 'P005',
        name: 'ชุดเดรสสีดำ',
        category: 'ชุดเดรส',
        price: 1299,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&q=80',
        rating: 4.9,
        sold: 234
    },
    {
        id: 6,
        code: 'P006',
        name: 'ชุดเดรสลายดอก',
        category: 'ชุดเดรส',
        price: 899,
        image: 'https://images.unsplash.com/photo-1572804013309-27a88b4a11c8?w=500&q=80',
        rating: 4.7,
        sold: 112
    },
    {
        id: 7,
        code: 'P007',
        name: 'เสื้อโค้ทสีน้ำตาล',
        category: 'เสื้อโค้ท',
        price: 1599,
        image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=500&q=80',
        rating: 4.8,
        sold: 78
    },
    {
        id: 8,
        code: 'P008',
        name: 'เสื้อโค้ทดำ',
        category: 'เสื้อโค้ท',
        price: 1799,
        image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&q=80',
        rating: 4.6,
        sold: 145
    },
    {
        id: 9,
        code: 'P009',
        name: 'เสื้อยืดคอวี',
        category: 'เสื้อ',
        price: 299,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80',
        rating: 4.5,
        sold: 156
    },
    {
        id: 10,
        code: 'P010',
        name: 'กำไล',
        category: 'กำไล',
        price: 299,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80',
        rating: 4.5,
        sold: 156
    },
];

// Local Storage Management
class Store {
    static getCart() {
        return JSON.parse(localStorage.getItem('cart')) || [];
    }

    static saveCart(cart) {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    static getUser() {
        return JSON.parse(localStorage.getItem('user')) || null;
    }

    static saveUser(user) {
        localStorage.setItem('user', JSON.stringify(user));
    }

    static clearUser() {
        localStorage.removeItem('user');
    }
}

// ==========================================
// CART MANAGEMENT
// ==========================================

let cart = Store.getCart();
let currentUser = Store.getUser();
let selectedCategory = 'all';

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    Store.saveCart(cart);
    updateCartCount();
    showNotification(`เพิ่ม "${product.name}" ลงตะกร้า!`);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    Store.saveCart(cart);
    updateCartCount();
    renderCart();
}

// Update quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity = newQuantity;
        Store.saveCart(cart);
        updateCartCount();
        renderCart();
    }
}

// Update cart count badge
function updateCartCount() {
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = total;
    }
}

// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const page = document.getElementById(pageName + 'Page');
    if (page) {
        page.classList.add('active');

        // Call render functions based on page
        if (pageName === 'home') {
            renderFeaturedProducts();
        } else if (pageName === 'shop') {
            renderShopProducts();
        } else if (pageName === 'cart') {
            renderCart();
        } else if (pageName === 'checkout') {
            renderCheckoutSummary();
        }
    }

    // Update navigation active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Close user menu
    closeUserMenu();

    // Scroll to top
    window.scrollTo(0, 0);
}

// ==========================================
// PRODUCTS RENDERING
// ==========================================

function renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    const featured = products.slice(0, 4);
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
}

function renderShopProducts() {
    const container = document.getElementById('shopProducts');
    if (!container) return;

    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'all') {
        filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Filter by search
    const searchTerm = document.getElementById('searchInput')?.value?.toLowerCase() || '';
    if (searchTerm) {
        filtered = filtered.filter(p => {
            const productCode = 'P' + String(p.id).padStart(3, '0');
            return p.name.toLowerCase().includes(searchTerm) || productCode.toLowerCase().includes(searchTerm);
        });
    }

    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <p style="color: var(--text-light); font-size: 1.1rem;">ไม่พบสินค้า</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    const productCode = 'P' + String(product.id).padStart(3, '0');
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" class="product-img">
            </div>
            <div class="product-info">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <span class="product-category-badge" style="margin-bottom: 0;">${product.category}</span>
                    <span style="font-size: 0.8rem; color: var(--text-light); font-weight: 600;">รหัส: ${productCode}</span>
                </div>
                <h3 class="product-name">${product.name}</h3>
                
                <div class="product-price-section">
                    <div class="wholesale-price">
                        <span class="price-value">฿${product.price}</span>
                    </div>
                    <div class="stock-info">คงเหลือ ${product.sold} ชิ้น</div>
                </div>
            </div>
        </div>
    `;
}

// ==========================================
// CART RENDERING
// ==========================================

function renderCart() {
    const itemsContainer = document.getElementById('cartItems');
    if (!itemsContainer) return;

    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>ตะกร้าของคุณว่างเปล่า</p>
                <button class="btn btn-primary" onclick="showPage('shop')">ไปช้อปสินค้า</button>
            </div>
        `;
        document.querySelector('.cart-summary').style.display = 'none';
        return;
    }

    document.querySelector('.cart-summary').style.display = 'block';

    itemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p class="product-category">${item.category}</p>
                <p class="cart-item-price">฿${item.price.toLocaleString()}</p>
            </div>
            <div>
                <div class="quantity-control">
                    <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                    <span style="width: 30px; text-align: center; font-weight: 600;">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <button onclick="removeFromCart(${item.id})" style="
                    margin-top: 0.5rem;
                    color: #ef4444;
                    background: transparent;
                    border: none;
                    cursor: pointer;
                    font-size: 0.875rem;
                    font-weight: 600;
                ">ลบ</button>
            </div>
        </div>
    `).join('');

    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingCost = 50;
    const total = subtotal + shippingCost;

    document.getElementById('subtotal').textContent = `฿${subtotal.toLocaleString()}`;
    document.getElementById('total').textContent = `฿${total.toLocaleString()}`;
}

// ==========================================
// CHECKOUT RENDERING
// ==========================================

function renderCheckoutSummary() {
    const container = document.getElementById('checkoutSummary');
    if (!container) return;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingCost = 50;
    const total = subtotal + shippingCost;

    container.innerHTML = `
        ${cart.map(item => `
            <div class="checkout-summary-row">
                <span>${item.name} × ${item.quantity}</span>
                <span>฿${(item.price * item.quantity).toLocaleString()}</span>
            </div>
        `).join('')}
        <div class="checkout-summary-row">
            <span>ค่าจัดส่ง</span>
            <span>฿${shippingCost}</span>
        </div>
        <div class="checkout-summary-row total">
            <span>รวมทั้งหมด</span>
            <span>฿${total.toLocaleString()}</span>
        </div>
    `;
}

// ==========================================
// FILTERING & SEARCH
// ==========================================

function filterByCategory(category) {
    selectedCategory = category;

    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    renderShopProducts();
}

function filterProducts() {
    renderShopProducts();
}

// ==========================================
// AUTHENTICATION
// ==========================================

function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (email && password) {
        currentUser = {
            email: email,
            name: email.split('@')[0]
        };

        Store.saveUser(currentUser);
        updateUserUI();
        showPage('home');
        showNotification(`ยินดีต้อนรับ ${currentUser.name}!`);

        // Reset form
        document.querySelector('#loginPage form').reset();
    }
}

function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    if (name && email && password) {
        currentUser = {
            email: email,
            name: name
        };

        Store.saveUser(currentUser);
        updateUserUI();
        showPage('home');
        showNotification(`ยินดีต้อนรับ ${currentUser.name}! 🎉`);

        // Reset form
        document.querySelector('#registerPage form').reset();
    }
}

function logout() {
    currentUser = null;
    Store.clearUser();
    updateUserUI();
    cart = [];
    Store.saveCart(cart);
    updateCartCount();
    showPage('home');
    showNotification('ออกจากระบบสำเร็จ');
}

function updateUserUI() {
    const userBtn = document.getElementById('userBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    if (currentUser) {
        userBtn.innerHTML = `<span style="color: var(--primary-color); font-weight: 600;">${currentUser.name}</span>`;
        logoutBtn.style.display = 'block';
    } else {
        userBtn.innerHTML = '<span class="user-icon">👤</span>';
        logoutBtn.style.display = 'none';
    }

    closeUserMenu();
}

function toggleUserMenu() {
    const menu = document.getElementById('userMenu');
    menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
}

function closeUserMenu() {
    document.getElementById('userMenu').style.display = 'none';
}

// ==========================================
// CHECKOUT HANDLING
// ==========================================

function proceedCheckout() {
    if (!currentUser) {
        showNotification('กรุณาเข้าสู่ระบบก่อน');
        showPage('login');
        return;
    }

    if (cart.length === 0) {
        showNotification('ตะกร้าของคุณว่างเปล่า');
        return;
    }

    showPage('checkout');
}

function handleCheckout(event) {
    event.preventDefault();

    const name = document.getElementById('shipName').value;
    const address = document.getElementById('shipAddress').value;
    const province = document.getElementById('shipProvince').value;
    const zip = document.getElementById('shipZip').value;
    const payment = document.querySelector('input[name="payment"]:checked').value;

    if (name && address && province && zip) {
        const order = {
            id: Date.now(),
            user: currentUser,
            items: cart,
            address: {
                name,
                address,
                province,
                zip
            },
            payment,
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 50,
            date: new Date().toLocaleDateString('th-TH'),
            status: 'pending'
        };

        // Save order to localStorage
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));

        // Clear cart
        cart = [];
        Store.saveCart(cart);
        updateCartCount();

        // Reset form
        event.target.reset();

        showNotification('✅ ขอบคุณสำหรับการสั่งซื้อ! เราจะติดต่อคุณเร็ว ๆ นี้');
        showPage('home');
    } else {
        showNotification('⚠️ กรุณากรอกข้อมูลทั้งหมด');
    }
}

// ==========================================
// UTILITIES
// ==========================================

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideIn 0.3s ease-in-out;
        max-width: 400px;
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', function () {
    // Load initial data
    cart = Store.getCart();
    currentUser = Store.getUser();

    // Update UI
    updateCartCount();
    updateUserUI();
    renderFeaturedProducts();

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Close user menu when clicking outside
    document.addEventListener('click', function (event) {
        const userBtn = document.getElementById('userBtn');
        const userMenu = document.getElementById('userMenu');

        if (!userBtn.contains(event.target) && !userMenu.contains(event.target)) {
            closeUserMenu();
        }
    });
});

// ==========================================
// END OF JAVASCRIPT
// ==========================================
