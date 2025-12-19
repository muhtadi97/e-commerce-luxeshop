// Aplikasi E-commerce
document.addEventListener('DOMContentLoaded', () => {
    // State aplikasi
    const state = {
        cart: [],
        favorites: [],
        products: [],
        currentFilter: 'all',
        currentSort: 'default'
    };
    
    // DOM Elements
    const cartBtn = document.getElementById('cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const clearCartBtn = document.getElementById('clear-cart');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    const favoritesBtn = document.getElementById('favorites-btn');
    const favoritesSidebar = document.getElementById('favorites-sidebar');
    const closeFavoritesBtn = document.getElementById('close-favorites');
    const favoritesItemsContainer = document.getElementById('favorites-items');
    const favoritesCount = document.getElementById('favorites-count');
    const emptyFavoritesMessage = document.getElementById('empty-favorites-message');
    
    const searchBtn = document.getElementById('search-btn');
    const searchContainer = document.getElementById('search-container');
    const closeSearchBtn = document.getElementById('close-search');
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckoutModal = document.getElementById('close-checkout-modal');
    const cancelCheckoutBtn = document.getElementById('cancel-checkout');
    const checkoutForm = document.getElementById('checkout-form');
    const successModal = document.getElementById('success-modal');
    const closeSuccessModal = document.getElementById('close-success-modal');
    
    const menuToggle = document.getElementById('menu-toggle');
    const navbar = document.querySelector('.navbar');
    
    // Inisialisasi
    loadFromLocalStorage();
    updateCartUI();
    updateFavoritesUI();
    setupEventListeners();
    
    // Setup event listeners
    function setupEventListeners() {
        // Cart
        cartBtn.addEventListener('click', toggleCartSidebar);
        closeCartBtn.addEventListener('click', toggleCartSidebar);
        clearCartBtn.addEventListener('click', clearCart);
        checkoutBtn.addEventListener('click', openCheckoutModal);
        
        // Favorites
        favoritesBtn.addEventListener('click', toggleFavoritesSidebar);
        closeFavoritesBtn.addEventListener('click', toggleFavoritesSidebar);
        
        // Search
        searchBtn.addEventListener('click', toggleSearchBar);
        closeSearchBtn.addEventListener('click', toggleSearchBar);
        searchForm.addEventListener('submit', handleSearch);
        
        // Checkout
        closeCheckoutModal.addEventListener('click', closeCheckoutModalFunc);
        cancelCheckoutBtn.addEventListener('click', closeCheckoutModalFunc);
        checkoutForm.addEventListener('submit', handleCheckout);
        closeSuccessModal.addEventListener('click', closeSuccessModalFunc);
        
        // Mobile menu
        menuToggle.addEventListener('click', toggleMobileMenu);
        
        // Close modals when clicking outside
        document.addEventListener('click', (e) => {
            if (e.target === checkoutModal) {
                closeCheckoutModalFunc();
            }
            if (e.target === successModal) {
                closeSuccessModalFunc();
            }
        });
        
        // Close modals with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeCheckoutModalFunc();
                closeSuccessModalFunc();
                if (cartSidebar.classList.contains('active')) {
                    toggleCartSidebar();
                }
                if (favoritesSidebar.classList.contains('active')) {
                    toggleFavoritesSidebar();
                }
                if (searchContainer.classList.contains('active')) {
                    toggleSearchBar();
                }
            }
        });
        
        // Event delegation untuk produk yang ditambahkan dinamis
        document.addEventListener('click', (e) => {
            // Tambah ke keranjang
            if (e.target.classList.contains('add-to-cart') || e.target.closest('.add-to-cart')) {
                const productCard = e.target.closest('.product-card');
                const productId = parseInt(productCard.dataset.id);
                addToCart(productId);
            }
            
            // Tambah ke favorit
            if (e.target.classList.contains('add-to-favorites') || e.target.closest('.add-to-favorites')) {
                const productCard = e.target.closest('.product-card');
                const productId = parseInt(productCard.dataset.id);
                toggleFavorite(productId);
            }
            
            // Kategori filter
            if (e.target.closest('.category-card')) {
                const categoryCard = e.target.closest('.category-card');
                const category = categoryCard.dataset.category;
                filterByCategory(category);
            }
            
            // Hapus item dari keranjang
            if (e.target.classList.contains('remove-item')) {
                const cartItem = e.target.closest('.cart-item');
                const productId = parseInt(cartItem.dataset.id);
                removeFromCart(productId);
            }
            
            // Ubah jumlah item di keranjang
            if (e.target.classList.contains('quantity-btn')) {
                const cartItem = e.target.closest('.cart-item');
                const productId = parseInt(cartItem.dataset.id);
                const isIncrease = e.target.classList.contains('increase');
                updateCartItemQuantity(productId, isIncrease);
            }
            
            // Hapus item dari favorit
            if (e.target.classList.contains('remove-favorite')) {
                const favoriteItem = e.target.closest('.favorite-item');
                const productId = parseInt(favoriteItem.dataset.id);
                toggleFavorite(productId);
            }
        });
    }
    
    // Cart Functions
    function addToCart(productId) {
        const product = getProductById(productId);
        if (!product) return;
        
        const existingItem = state.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            state.cart.push({
                ...product,
                quantity: 1
            });
        }
        
        updateCartUI();
        saveToLocalStorage();
        
        // Show feedback
        showNotification(`"${product.name}" ditambahkan ke keranjang`);
    }
    
    function removeFromCart(productId) {
        state.cart = state.cart.filter(item => item.id !== productId);
        updateCartUI();
        saveToLocalStorage();
    }
    
    function updateCartItemQuantity(productId, isIncrease) {
        const item = state.cart.find(item => item.id === productId);
        if (!item) return;
        
        if (isIncrease) {
            item.quantity += 1;
        } else {
            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                removeFromCart(productId);
                return;
            }
        }
        
        updateCartUI();
        saveToLocalStorage();
    }
    
    function clearCart() {
        if (state.cart.length === 0) return;
        
        if (confirm('Apakah Anda yakin ingin mengosongkan keranjang?')) {
            state.cart = [];
            updateCartUI();
            saveToLocalStorage();
            showNotification('Keranjang berhasil dikosongkan');
        }
    }
    
    function updateCartUI() {
        // Update count
        const totalItems = state.cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Update sidebar
        cartItemsContainer.innerHTML = '';
        
        if (state.cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-message">Keranjang belanja kosong</p>';
            cartTotalPrice.textContent = formatRupiah(0);
            return;
        }
        
        let totalPrice = 0;
        
        state.cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            totalPrice += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.dataset.id = item.id;
            
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">${formatRupiah(item.price)}</p>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button class="quantity-btn decrease">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn increase">+</button>
                    </div>
                    <button class="remove-item">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            cartItemsContainer.appendChild(cartItem);
        });
        
        // Update total price
        cartTotalPrice.textContent = formatRupiah(totalPrice);
    }
    
    // Favorites Functions
    function toggleFavorite(productId) {
        const product = getProductById(productId);
        if (!product) return;
        
        const index = state.favorites.findIndex(item => item.id === productId);
        
        if (index === -1) {
            state.favorites.push(product);
            showNotification(`"${product.name}" ditambahkan ke favorit`);
        } else {
            state.favorites.splice(index, 1);
            showNotification(`"${product.name}" dihapus dari favorit`);
        }
        
        updateFavoritesUI();
        updateFavoriteButtons();
        saveToLocalStorage();
    }
    
    function updateFavoritesUI() {
        // Update count
        favoritesCount.textContent = state.favorites.length;
        
        // Update sidebar
        favoritesItemsContainer.innerHTML = '';
        emptyFavoritesMessage.style.display = state.favorites.length === 0 ? 'block' : 'none';
        
        state.favorites.forEach(item => {
            const favoriteItem = document.createElement('div');
            favoriteItem.className = 'favorite-item';
            favoriteItem.dataset.id = item.id;
            
            favoriteItem.innerHTML = `
                <div class="favorite-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="favorite-item-info">
                    <h4 class="favorite-item-title">${item.name}</h4>
                    <p class="favorite-item-price">${formatRupiah(item.price)}</p>
                </div>
                <button class="remove-item remove-favorite">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            
            favoritesItemsContainer.appendChild(favoriteItem);
        });
    }
    
    function updateFavoriteButtons() {
        // Update semua tombol favorit di produk
        document.querySelectorAll('.product-card').forEach(card => {
            const productId = parseInt(card.dataset.id);
            const favoriteBtn = card.querySelector('.add-to-favorites');
            const heartIcon = favoriteBtn.querySelector('i');
            
            if (state.favorites.some(item => item.id === productId)) {
                favoriteBtn.classList.add('favorited');
                heartIcon.className = 'fas fa-heart';
            } else {
                favoriteBtn.classList.remove('favorited');
                heartIcon.className = 'far fa-heart';
            }
        });
    }
    
    // Search Functions
    function toggleSearchBar() {
        searchContainer.classList.toggle('active');
        if (searchContainer.classList.contains('active')) {
            searchInput.focus();
        }
    }
    
    function handleSearch(e) {
        e.preventDefault();
        const query = searchInput.value.trim().toLowerCase();
        
        if (!query) return;
        
        // Filter produk berdasarkan query
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(query) || 
            product.description.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );
        
        // Update tampilan produk
        const productsGrid = document.getElementById('products-grid');
        productsGrid.innerHTML = '';
        
        if (filteredProducts.length === 0) {
            productsGrid.innerHTML = '<p class="no-results">Tidak ada produk yang ditemukan</p>';
            return;
        }
        
        filteredProducts.forEach(product => {
            const productElement = createProductElement(product);
            productsGrid.appendChild(productElement);
        });
        
        // Update tombol favorit
        updateFavoriteButtons();
        
        // Tutup search bar
        toggleSearchBar();
        searchInput.value = '';
        
        // Scroll ke bagian produk
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Checkout Functions
    function openCheckoutModal() {
        if (state.cart.length === 0) {
            alert('Keranjang belanja kosong. Tambahkan produk terlebih dahulu.');
            return;
        }
        
        // Update ringkasan pesanan
        updateOrderSummary();
        
        // Tampilkan modal
        checkoutModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeCheckoutModalFunc() {
        checkoutModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        checkoutForm.reset();
        clearValidationErrors();
    }
    
    function updateOrderSummary() {
        const orderSummaryItems = document.getElementById('order-summary-items');
        const orderTotalPrice = document.getElementById('order-total-price');
        
        orderSummaryItems.innerHTML = '';
        let totalPrice = 0;
        
        state.cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            totalPrice += itemTotal;
            
            const orderItem = document.createElement('div');
            orderItem.className = 'order-item';
            
            orderItem.innerHTML = `
                <span>${item.name} x${item.quantity}</span>
                <span>${formatRupiah(itemTotal)}</span>
            `;
            
            orderSummaryItems.appendChild(orderItem);
        });
        
        orderTotalPrice.textContent = formatRupiah(totalPrice);
    }
    
    function handleCheckout(e) {
        e.preventDefault();
        
        if (!validateCheckoutForm()) return;
        
        // Simulasi proses checkout
        setTimeout(() => {
            closeCheckoutModalFunc();
            showSuccessModal();
            
            // Kosongkan keranjang setelah checkout berhasil
            state.cart = [];
            updateCartUI();
            saveToLocalStorage();
        }, 1000);
    }
    
    function validateCheckoutForm() {
        let isValid = true;
        clearValidationErrors();
        
        // Validasi nama
        const name = document.getElementById('name').value.trim();
        if (!name) {
            document.getElementById('name-error').textContent = 'Nama lengkap harus diisi';
            isValid = false;
        }
        
        // Validasi email
        const email = document.getElementById('email').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            document.getElementById('email-error').textContent = 'Email harus diisi';
            isValid = false;
        } else if (!emailRegex.test(email)) {
            document.getElementById('email-error').textContent = 'Format email tidak valid';
            isValid = false;
        }
        
        // Validasi telepon
        const phone = document.getElementById('phone').value.trim();
        const phoneRegex = /^[0-9]{10,13}$/;
        if (!phone) {
            document.getElementById('phone-error').textContent = 'Nomor telepon harus diisi';
            isValid = false;
        } else if (!phoneRegex.test(phone)) {
            document.getElementById('phone-error').textContent = 'Format nomor telepon tidak valid';
            isValid = false;
        }
        
        // Validasi alamat
        const address = document.getElementById('address').value.trim();
        if (!address) {
            document.getElementById('address-error').textContent = 'Alamat harus diisi';
            isValid = false;
        }
        
        // Validasi metode pembayaran
        const payment = document.getElementById('payment').value;
        if (!payment) {
            document.getElementById('payment-error').textContent = 'Pilih metode pembayaran';
            isValid = false;
        }
        
        return isValid;
    }
    
    function clearValidationErrors() {
        document.querySelectorAll('.error-message').forEach(el => {
            el.textContent = '';
        });
    }
    
    function showSuccessModal() {
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeSuccessModalFunc() {
        successModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Helper Functions
    function getProductById(id) {
        return products.find(product => product.id === id);
    }
    
    function toggleCartSidebar() {
        cartSidebar.classList.toggle('active');
        document.body.style.overflow = cartSidebar.classList.contains('active') ? 'hidden' : 'auto';
    }
    
    function toggleFavoritesSidebar() {
        favoritesSidebar.classList.toggle('active');
        document.body.style.overflow = favoritesSidebar.classList.contains('active') ? 'hidden' : 'auto';
    }
    
    function toggleMobileMenu() {
        navbar.classList.toggle('active');
    }
    
    function filterByCategory(category) {
        // Update filter dropdown
        document.getElementById('category-filter').value = category;
        
        // Trigger change event
        document.getElementById('category-filter').dispatchEvent(new Event('change'));
        
        // Scroll ke produk
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
    
    function showNotification(message) {
        // Buat elemen notifikasi
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        `;
        
        // Styling notifikasi
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: var(--success-color);
            color: white;
            padding: 15px 20px;
            border-radius: var(--border-radius);
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: var(--shadow);
            z-index: 2000;
            animation: slideIn 0.3s ease;
        `;
        
        // Tambahkan ke body
        document.body.appendChild(notification);
        
        // Hapus setelah 3 detik
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
        
        // Tambahkan animasi CSS
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // Local Storage Functions
    function saveToLocalStorage() {
        localStorage.setItem('luxeshop_cart', JSON.stringify(state.cart));
        localStorage.setItem('luxeshop_favorites', JSON.stringify(state.favorites));
    }
    
    function loadFromLocalStorage() {
        const savedCart = localStorage.getItem('luxeshop_cart');
        const savedFavorites = localStorage.getItem('luxeshop_favorites');
        
        if (savedCart) {
            state.cart = JSON.parse(savedCart);
        }
        
        if (savedFavorites) {
            state.favorites = JSON.parse(savedFavorites);
        }
    }
    
    // Update UI setelah produk dimuat
    setTimeout(() => {
        updateFavoriteButtons();
    }, 100);
});

// Fungsi formatRupiah dari products.js (diperlukan juga di sini)
function formatRupiah(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(price);
}