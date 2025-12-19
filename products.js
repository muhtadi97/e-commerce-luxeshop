// Data produk dengan gambar dari Unsplash
const products = [
    {
        id: 1,
        name: "Smartphone Pro X",
        description: "Smartphone flagship dengan kamera 108MP dan baterai tahan lama.",
        price: 8999000,
        oldPrice: 9999000,
        category: "elektronik",
        badge: "Terlaris",
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1228&q=80"
    },
    {
        id: 2,
        name: "Laptop Ultrabook",
        description: "Laptop tipis dengan prosesor terbaru dan layar 4K.",
        price: 15999000,
        oldPrice: 17999000,
        category: "elektronik",
        badge: "Diskon",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80"
    },
    {
        id: 3,
        name: "Jam Tangan Premium",
        description: "Jam tangan elegan dengan material stainless steel.",
        price: 2999000,
        oldPrice: 3499000,
        category: "fashion",
        badge: "Baru",
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1180&q=80"
    },
    {
        id: 4,
        name: "Sepatu Sneakers",
        description: "Sepatu sneakers nyaman untuk aktivitas sehari-hari.",
        price: 799000,
        oldPrice: 999000,
        category: "fashion",
        badge: null,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80"
    },
    {
        id: 5,
        name: "Blender Multifungsi",
        description: "Blender dengan 8 kecepatan dan kapasitas besar.",
        price: 899000,
        oldPrice: 1099000,
        category: "rumah",
        badge: "Diskon",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
        id: 6,
        name: "Lampu LED Minimalis",
        description: "Lampu LED dengan desain minimalis dan hemat energi.",
        price: 299000,
        oldPrice: 399000,
        category: "rumah",
        badge: null,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80"
    },
    {
        id: 7,
        name: "Dumbell Set 20kg",
        description: "Set dumbell untuk latihan di rumah dengan kualitas premium.",
        price: 699000,
        oldPrice: 899000,
        category: "olahraga",
        badge: "Terlaris",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
        id: 8,
        name: "Yoga Mat Premium",
        description: "Mat yoga dengan bahan non-slip dan tebal nyaman.",
        price: 349000,
        oldPrice: 449000,
        category: "olahraga",
        badge: null,
        image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
        id: 9,
        name: "Headphone Wireless",
        description: "Headphone dengan noise cancellation dan baterai 30 jam.",
        price: 2499000,
        oldPrice: 2999000,
        category: "elektronik",
        badge: "Diskon",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
        id: 10,
        name: "Kamera Mirrorless",
        description: "Kamera mirrorless dengan sensor full-frame dan lensa kit.",
        price: 12999000,
        oldPrice: 14999000,
        category: "elektronik",
        badge: "Baru",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1158&q=80"
    },
    {
        id: 11,
        name: "Jaket Hoodie Premium",
        description: "Jaket hoodie dengan bahan katun premium dan desain modern.",
        price: 499000,
        oldPrice: 649000,
        category: "fashion",
        badge: null,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    },
    {
        id: 12,
        name: "Panci Set Stainless",
        description: "Set panci stainless steel 5 pcs dengan kualitas terbaik.",
        price: 899000,
        oldPrice: 1199000,
        category: "rumah",
        badge: "Diskon",
        image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    }
];

// Fungsi untuk memformat harga ke format Rupiah
function formatRupiah(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(price);
}

// Fungsi untuk membuat elemen produk
function createProductElement(product) {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.dataset.id = product.id;
    productCard.dataset.category = product.category;
    
    const badge = product.badge ? `<div class="product-badge">${product.badge}</div>` : '';
    
    const oldPrice = product.oldPrice ? `<span class="product-old-price">${formatRupiah(product.oldPrice)}</span>` : '';
    
    productCard.innerHTML = `
        <div class="product-image-container">
            ${badge}
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">
                ${formatRupiah(product.price)}
                ${oldPrice}
            </div>
            <div class="product-actions">
                <button class="add-to-cart">Tambah ke Keranjang</button>
                <button class="add-to-favorites">
                    <i class="far fa-heart"></i>
                </button>
            </div>
        </div>
    `;
    
    return productCard;
}

// Fungsi untuk menampilkan produk
function displayProducts(productsToDisplay) {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';
    
    productsToDisplay.forEach(product => {
        const productElement = createProductElement(product);
        productsGrid.appendChild(productElement);
    });
}

// Fungsi untuk memfilter produk berdasarkan kategori
function filterProductsByCategory(category) {
    if (category === 'all') {
        return products;
    }
    return products.filter(product => product.category === category);
}

// Fungsi untuk mengurutkan produk
function sortProducts(productsToSort, sortBy) {
    const sortedProducts = [...productsToSort];
    
    switch(sortBy) {
        case 'price-asc':
            return sortedProducts.sort((a, b) => a.price - b.price);
        case 'price-desc':
            return sortedProducts.sort((a, b) => b.price - a.price);
        case 'name':
            return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
        default:
            return sortedProducts;
    }
}

// Inisialisasi tampilan produk
document.addEventListener('DOMContentLoaded', () => {
    // Tampilkan semua produk awal
    displayProducts(products.slice(0, 8));
    
    // Setup filter kategori
    const categoryFilter = document.getElementById('category-filter');
    categoryFilter.addEventListener('change', () => {
        const filteredProducts = filterProductsByCategory(categoryFilter.value);
        const sortedProducts = sortProducts(filteredProducts, document.getElementById('sort-by').value);
        displayProducts(sortedProducts.slice(0, 8));
    });
    
    // Setup pengurutan
    const sortBy = document.getElementById('sort-by');
    sortBy.addEventListener('change', () => {
        const filteredProducts = filterProductsByCategory(categoryFilter.value);
        const sortedProducts = sortProducts(filteredProducts, sortBy.value);
        displayProducts(sortedProducts.slice(0, 8));
    });
    
    // Setup load more button
    let visibleProducts = 8;
    const loadMoreBtn = document.getElementById('load-more');
    
    loadMoreBtn.addEventListener('click', () => {
        const filteredProducts = filterProductsByCategory(categoryFilter.value);
        const sortedProducts = sortProducts(filteredProducts, sortBy.value);
        
        visibleProducts += 4;
        displayProducts(sortedProducts.slice(0, visibleProducts));
        
        // Sembunyikan tombol jika sudah menampilkan semua produk
        if (visibleProducts >= sortedProducts.length) {
            loadMoreBtn.style.display = 'none';
        }
    });
});