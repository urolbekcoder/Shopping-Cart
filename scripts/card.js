// Mahsulotlar ro'yxati
const products = [
    { id: 1, name: "iPhone 12", price: 999, icon: "ri-apple-line" },
    { id: 2, name: "Samsung Galaxy S21", price: 799, icon: "ri-android-line" },
    { id: 3, name: "Google Pixel 5", price: 699, icon: "ri-google-line" },
    { id: 4, name: "OnePlus 9", price: 729, icon: "ri-smartphone-line" },
    { id: 5, name: "Xiaomi Mi 11", price: 649, icon: "ri-phone-line" },
    { id: 6, name: "Sony Xperia 5", price: 899, icon: "ri-camera-line" }
];

// ShoppingCart obyekti
const ShoppingCart = {
    cart: [],

    // Mahsulotni savatchaga qo'shish
    addProduct: function(productId, quantity) {
        try {
            if (quantity < 1) {
                this.showToast("Miqdor 1 dan kichik bo'lishi mumkin emas!", 'error');
                return;
            }

            const product = products.find(p => p.id === productId);
            if (!product) {
                this.showToast(`Mahsulot ID: ${productId} topilmadi!`, 'error');
                return;
            }

            const existingItem = this.cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += quantity;
                this.showToast(`${product.name} miqdori ${quantity} taga oshirildi`, 'success');
            } else {
                this.cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: quantity
                });
                this.showToast(`${product.name} savatchaga qo'shildi!`, 'success');
            }
            
            this.updateCartUI();
            this.updateCartCount();
            
        } catch (error) {
            this.showToast(error.message, 'error');
        }
    },

    // Savatchadan mahsulotni o'chirish
    removeProduct: function(productId) {
        const productIndex = this.cart.findIndex(item => item.id === productId);
        
        if (productIndex === -1) {
            this.showToast(`Mahsulot savatchada topilmadi!`, 'error');
            return;
        }
        
        const removedProduct = this.cart[productIndex];
        this.cart.splice(productIndex, 1);
        this.showToast(`${removedProduct.name} savatchadan o'chirildi`, 'warning');
        
        this.updateCartUI();
        this.updateCartCount();
    },

    // Savatchadagi mahsulotlarni ko'rish
    viewCart: function() {
        if (this.cart.length === 0) {
            console.log("Savatcha bo'sh");
            return [];
        }
        
        console.log("=== SAVATCHA MAHSULOTLARI ===");
        this.cart.forEach(item => {
            console.log(`${item.name} - ${item.quantity} dona - $${item.price * item.quantity}`);
        });
        console.log(`Umumiy summa: $${this.getTotalPrice()}`);
        
        return this.cart;
    },

    // Savatchaning umumiy summasini hisoblash
    getTotalPrice: function() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    // Savatchani tozalash
    clearCart: function() {
        if (this.cart.length === 0) {
            this.showToast("Savatcha allaqachon bo'sh", 'warning');
            return;
        }
        
        this.cart = [];
        this.showToast("Savatcha tozalandi!", 'success');
        this.updateCartUI();
        this.updateCartCount();
    },

    // Mahsulot miqdorini o'zgartirish
    updateQuantity: function(productId, delta) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            const newQuantity = item.quantity + delta;
            if (newQuantity <= 0) {
                this.removeProduct(productId);
            } else {
                item.quantity = newQuantity;
                this.updateCartUI();
                this.updateCartCount();
                this.showToast(`${item.name} miqdori o'zgartirildi`, 'success');
            }
        }
    },

    // UI ni yangilash
    updateCartUI: function() {
        const cartContent = document.getElementById('cartContent');
        const cartFooter = document.getElementById('cartFooter');
        const totalPriceElement = document.getElementById('totalPrice');
        
        if (!cartContent) return;
        
        if (this.cart.length === 0) {
            cartContent.innerHTML = `
                <div class="empty-cart">
                    <i class="ri-shopping-bag-line"></i>
                    <p>Savatcha bo'sh</p>
                    <span>Mahsulot qo'shing</span>
                </div>
            `;
            if (cartFooter) cartFooter.style.display = 'none';
        } else {
            cartContent.innerHTML = this.cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="item-price">$${item.price}</div>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="ShoppingCart.updateQuantity(${item.id}, -1)">
                                <i class="ri-subtract-line"></i>
                            </button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn" onclick="ShoppingCart.updateQuantity(${item.id}, 1)">
                                <i class="ri-add-line"></i>
                            </button>
                        </div>
                    </div>
                    <div class="cart-item-actions">
                        <button class="remove-item-btn" onclick="ShoppingCart.removeProduct(${item.id})">
                            <i class="ri-delete-bin-line"></i>
                        </button>
                    </div>
                </div>
            `).join('');
            
            const totalPrice = this.getTotalPrice();
            if (totalPriceElement) totalPriceElement.textContent = `$${totalPrice}`;
            if (cartFooter) cartFooter.style.display = 'block';
        }
    },

    // Savatchadagi mahsulotlar sonini yangilash
    updateCartCount: function() {
        const cartCount = document.getElementById('cartCount');
        if (!cartCount) return;
        
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        cartCount.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartCount.style.transform = 'scale(1)';
        }, 300);
    },

    // Toast xabarlarini ko'rsatish
    showToast: function(message, type = 'success') {
        const toast = document.getElementById('toast');
        if (!toast) return;
        
        toast.textContent = message;
        toast.className = `toast ${type} show`;
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    },

    // Mahsulotlarni saralash
    sortProducts: function(order = 'default') {
        let sortedProducts = [...products];
        
        switch(order) {
            case 'asc':
                sortedProducts.sort((a, b) => a.price - b.price);
                this.showToast('Mahsulotlar narx bo\'yicha o\'sish tartibida saralandi', 'success');
                break;
            case 'desc':
                sortedProducts.sort((a, b) => b.price - a.price);
                this.showToast('Mahsulotlar narx bo\'yicha kamayish tartibida saralandi', 'success');
                break;
            default:
                sortedProducts = [...products];
                this.showToast('Mahsulotlar standart tartibda ko\'rsatilmoqda', 'success');
        }
        
        this.displayProducts(sortedProducts);
    },

    // Mahsulotlarni UI da ko'rsatish
    displayProducts: function(productsToShow) {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;
        
        productsGrid.innerHTML = productsToShow.map(product => `
            <div class="product-card">
                <i class="${product.icon}"></i>
                <h3>${product.name}</h3>
                <div class="price">${product.price}</div>
                <button class="add-to-cart-btn" onclick="ShoppingCart.addProduct(${product.id}, 1)">
                    <i class="ri-shopping-cart-line"></i>
                    Savatchaga qo'shish
                </button>
            </div>
        `).join('');
    }
};

// Sahifa yuklanganda ishga tushirish
document.addEventListener('DOMContentLoaded', () => {
    console.log("Shopping Cart tizimi yuklandi!");
    
    // Mahsulotlarni ko'rsatish
    ShoppingCart.displayProducts(products);
    
    // Savatchani tozalash tugmasi
    const clearCartBtn = document.getElementById('clearCartBtn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            ShoppingCart.clearCart();
        });
    }
    
    // Saralash tugmalari
    const sortBtns = document.querySelectorAll('.sort-btn');
    sortBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sortBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const sortType = btn.dataset.sort;
            ShoppingCart.sortProducts(sortType);
        });
    });
    
    // Console testlari
    console.log("=== SHOPPING CART TEST ===");
    console.log("✅ Tizim muvaffaqiyatli ishga tushdi!");
    console.log("✅ Mahsulotlarni qo'shish uchun tugmalar tayyor!");
});

// Global obyektni window ga bog'lash - BU JUDA MUHIM!
window.ShoppingCart = ShoppingCart;