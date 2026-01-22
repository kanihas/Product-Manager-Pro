// State Management
const state = {
    products: [],
    viewMode: 'grid', // 'grid' | 'list'
    searchQuery: '',
    currentPage: 1,
    itemsPerPage: 8,
    isModalOpen: false,
    editingProduct: null
};

// Icon Configuration (SVGs)
const icons = {
    search: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    grid: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
    list: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>`,
    plus: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
    edit: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>`,
    trash: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>`,
    x: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    left: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
    right: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
    packageX: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mb-4 opacity-50"><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m7.5 4.27 9 5.15"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" x2="12" y1="22" y2="12"/><line x1="18.5" x2="22" y1="22" y2="18.5"/><line x1="22" x2="18.5" y1="22" y2="18.5"/></svg>`,
    save: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/></svg>`
};

// Initial Data Generation
function generateMockProducts() {
    const categories = ['Electronics', 'Clothing', 'Home', 'Accessories', 'Sports', 'Beauty'];

    const productNames = {
        Electronics: ['Wireless Noise-Canceling Headphones', 'Ultra HD Smart Camera', 'Mechanical Gaming Keyboard', 'Portable Power Bank', 'Smart Fitness Tracker', 'Bluetooth Speaker Pro', 'Curved Gaming Monitor'],
        Clothing: ['Organic Cotton T-Shirt', 'Slim-Fit Denim Jeans', 'Waterproof Hiking Jacket', 'Breathable Running Shorts', 'Merino Wool Sweater', 'Thermal Base Layer', 'Casual Linen Shirt'],
        Home: ['Minimalist LED Desk Lamp', 'Ergonomic Office Chair', 'Ceramic Pour-Over Set', 'Smart Air Purifier', 'Weighted Anxiety Blanket', 'Digital Wall Clock', 'Bamboo Storage Set'],
        Accessories: ['Genuine Leather Wallet', 'Polarized Aviator Sunglasses', 'Canvas Travel Backpack', 'Stainless Steel Watch', 'RFID Blocking Card Holder', 'Classic Fedora Hat', 'Smartphone Gimbal'],
        Sports: ['Non-Slip Yoga Mat', 'Adjustable Dumbbell Set', 'Insulated Water Bottle', 'Compression Knee Sleeve', 'Professional Tennis Racket', 'Resistance Band Kit', 'Cycling Helmet'],
        Beauty: ['Rejuvenating Face Serum', 'Matte Velvet Lipstick', 'Organic Daily Moisturizer', 'Volumizing Mascara', 'Luxury Perfume', 'Hydrating Face Mask', 'Professional Makeup Brush Set']
    };

    const adjectives = ['Premium', 'Sleek', 'Durable', 'Professional', 'Compact', 'Luxury', 'Eco-Friendly', 'High-Performance', 'Versatile', 'Classic'];

    const descriptions = [
        "Designed for the modern professional, featuring top-tier materials and craftsmanship.",
        "Experience ultimate comfort and style with this meticulously engineered product.",
        "Built to last, this item combines durability with a sleek, contemporary aesthetic.",
        "Perfect for daily use, offering a blend of functionality and premium design.",
        "Elevate your lifestyle with this high-quality essential, crafted for excellence."
    ];

    return Array.from({ length: 25 }, (_, i) => {
        const category = categories[i % categories.length];
        const categoryItems = productNames[category];
        const baseName = categoryItems[i % categoryItems.length];
        const adj = adjectives[i % adjectives.length];

        // Unique random price
        const price = (Math.random() * 400 + 20).toFixed(2);

        // Map categories to better search terms for LoremFlickr
        const imageKeywords = {
            'Electronics': 'tech,gadget',
            'Clothing': 'clothing,fashion',
            'Home': 'furniture,decor',
            'Accessories': 'fashion,accessories',
            'Sports': 'sports,fitness',
            'Beauty': 'makeup,cosmetics,skincare'
        };

        const keyword = imageKeywords[category] || category.toLowerCase();
        const imageUrl = `https://loremflickr.com/400/400/${keyword}?lock=${i}`;

        return {
            id: i + 1,
            name: `${adj} ${baseName}`,
            price: price,
            category: category,
            stock: Math.floor(Math.random() * 150),
            description: descriptions[i % descriptions.length] + ` Unique model #${1000 + i}.`,
            imageUrl: imageUrl
        };
    });
}


// Logic: Filtering & Pagination
function getFilteredProducts() {
    const term = state.searchQuery.toLowerCase().trim();
    return state.products.filter(p =>
        p.name.toLowerCase().includes(term)
    );
}

function getCurrentPageProducts(filtered) {
    const start = (state.currentPage - 1) * state.itemsPerPage;
    return filtered.slice(start, start + state.itemsPerPage);
}

// Logic: CRUD
function handleAddProduct(product) {
    const newProduct = { ...product, id: Date.now() };
    state.products = [newProduct, ...state.products];
    // Reset to page 1 if searching/filtering allows
    renderApp();
    closeModal();
}

function handleUpdateProduct(product) {
    state.products = state.products.map(p => p.id === product.id ? product : p);
    renderApp();
    closeModal();
}

function handleDeleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        state.products = state.products.filter(p => p.id !== id);
        renderApp();
    }
}

// DOM Rendering
function renderApp() {
    renderHeader();
    renderProductList();
    renderPagination();
}

function renderHeader() {
    // Update view toggle buttons active state
    document.getElementById('btn-grid').className = `p-2 rounded-md transition-all ${state.viewMode === 'grid' ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-md' : 'text-gray-400 hover:text-white'}`;
    document.getElementById('btn-list').className = `p-2 rounded-md transition-all ${state.viewMode === 'list' ? 'bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-md' : 'text-gray-400 hover:text-white'}`;

    // Update count
    const filtered = getFilteredProducts();
    document.getElementById('result-count').innerHTML = `Showing <span class="text-white">${filtered.length}</span> results`;
}

function renderProductList() {
    const container = document.getElementById('product-container');
    const filtered = getFilteredProducts();

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="col-span-full min-h-[400px] flex flex-col items-center justify-center text-gray-500 glass-panel rounded-2xl p-8">
                ${icons.packageX}
                <h3 class="text-xl font-semibold mb-2">No Products Found</h3>
                <p>Try adjusting your search terms.</p>
            </div>
        `;
        return;
    }

    const current = getCurrentPageProducts(filtered);

    if (state.viewMode === 'grid') {
        container.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6';
        container.innerHTML = current.map(product => `
            <div class="glass rounded-xl overflow-hidden hover:scale-[1.02] transition-transform duration-300 group flex flex-col h-full animate-fade-in relative">
                <div class="relative h-48 overflow-hidden bg-gray-800">
                    <img src="${product.imageUrl}" alt="${product.name}" onerror="this.src='https://placehold.co/400x400?text=No+Image'" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                    <div class="absolute inset-0 bg-gradient-to-t from-[#1e222d] to-transparent opacity-60"></div>
                    <div class="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onclick="openEditModal(${product.id})" class="p-2 bg-blue-500/20 text-blue-400 rounded-full hover:bg-blue-500 hover:text-white backdrop-blur-md transition-all">
                            ${icons.edit}
                        </button>
                        <button onclick="handleDeleteProduct(${product.id})" class="p-2 bg-red-500/20 text-red-400 rounded-full hover:bg-red-500 hover:text-white backdrop-blur-md transition-all">
                            ${icons.trash}
                        </button>
                    </div>
                    <span class="absolute bottom-2 left-2 bg-black/50 backdrop-blur-md px-3 py-1 text-xs font-semibold rounded-full text-white border border-white/10">
                        ${product.category}
                    </span>
                </div>
                <div class="p-5 flex flex-col flex-grow">
                    <h3 class="font-bold text-lg text-gray-100 mb-2 truncate">${product.name}</h3>
                    <p class="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">${product.description}</p>
                    <div class="flex items-center justify-between mt-auto pt-4 border-t border-gray-700/50">
                        <div class="flex flex-col">
                            <span class="text-xs text-gray-500 uppercase font-bold">Price</span>
                            <span class="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">$${product.price}</span>
                        </div>
                        <div class="flex flex-col items-end">
                            <span class="text-xs text-gray-500 uppercase font-bold">Stock</span>
                            <span class="text-sm font-medium px-2 py-0.5 rounded ${product.stock < 10 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}">
                                ${product.stock} units
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    } else {
        container.className = 'glass-panel rounded-2xl overflow-hidden';
        container.innerHTML = `
            <div class="overflow-x-auto">
                <table class="w-full text-left text-sm">
                    <thead class="bg-gray-900/50 text-gray-400 uppercase text-xs">
                        <tr>
                            <th class="p-4 font-semibold">Product</th>
                            <th class="p-4 font-semibold hidden sm:table-cell">Category</th>
                            <th class="p-4 font-semibold">Price</th>
                            <th class="p-4 font-semibold">Stock</th>
                            <th class="p-4 font-semibold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${current.map(product => `
                            <tr class="border-b border-gray-700/50 hover:bg-gray-800/30 transition-colors animate-fade-in group">
                                <td class="p-4">
                                    <div class="flex items-center gap-4">
                                        <div class="h-12 w-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-700">
                                            <img src="${product.imageUrl}" alt="${product.name}" onerror="this.src='https://placehold.co/400x400?text=No+Image'" class="h-full w-full object-cover" />
                                        </div>
                                        <div>
                                            <div class="font-medium text-white">${product.name}</div>
                                            <div class="text-xs text-gray-500 sm:hidden">${product.category}</div>
                                        </div>
                                    </div>
                                </td>
                                <td class="p-4 hidden sm:table-cell">
                                    <span class="bg-gray-700/50 px-3 py-1 rounded-full text-xs text-gray-300 border border-gray-600">${product.category}</span>
                                </td>
                                <td class="p-4 font-semibold text-gray-200">$${product.price}</td>
                                <td class="p-4">
                                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${product.stock < 10 ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}">
                                        <span class="w-1.5 h-1.5 rounded-full ${product.stock < 10 ? 'bg-red-400' : 'bg-green-400'}"></span>
                                        ${product.stock}
                                    </span>
                                </td>
                                <td class="p-4 text-right">
                                    <div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onclick="openEditModal(${product.id})" class="p-2 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all" title="Edit">${icons.edit}</button>
                                        <button onclick="handleDeleteProduct(${product.id})" class="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-all" title="Delete">${icons.trash}</button>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }
}

function renderPagination() {
    const container = document.getElementById('pagination-controls');
    const filtered = getFilteredProducts();
    const totalPages = Math.ceil(filtered.length / state.itemsPerPage);

    if (filtered.length === 0) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = `
        <button onclick="changePage(${state.currentPage - 1})" ${state.currentPage === 1 ? 'disabled' : ''} class="p-2 rounded-lg bg-[#1a1d24] border border-gray-700 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition-all">
            ${icons.left}
        </button>
        <span class="text-sm font-medium text-gray-400">
            Page <span class="text-white">${state.currentPage}</span> of <span class="text-white">${totalPages}</span>
        </span>
        <button onclick="changePage(${state.currentPage + 1})" ${state.currentPage === totalPages ? 'disabled' : ''} class="p-2 rounded-lg bg-[#1a1d24] border border-gray-700 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition-all">
            ${icons.right}
        </button>
    `;
}

// Global Actions (exposed to HTML)
window.setViewMode = (mode) => {
    state.viewMode = mode;
    renderApp();
}

window.changePage = (page) => {
    state.currentPage = page;
    renderApp();
}

// Modal Logic
window.openAddModal = () => {
    state.editingProduct = null;
    state.isModalOpen = true;
    renderModal();
}

window.openEditModal = (id) => {
    state.editingProduct = state.products.find(p => p.id === id);
    state.isModalOpen = true;
    renderModal();
}

window.closeModal = () => {
    state.isModalOpen = false;
    document.getElementById('modal-overlay').classList.add('hidden');
}

function renderModal() {
    const modal = document.getElementById('modal-overlay');
    const title = document.getElementById('modal-title');
    const form = document.getElementById('product-form');

    modal.classList.remove('hidden');
    title.textContent = state.editingProduct ? 'Edit Product' : 'Add New Product';

    // Reset Form
    if (state.editingProduct) {
        form.name.value = state.editingProduct.name;
        form.price.value = state.editingProduct.price;
        form.stock.value = state.editingProduct.stock;
        form.category.value = state.editingProduct.category;
        form.description.value = state.editingProduct.description || '';
    } else {
        form.reset();
    }
}

// Form Handling
document.getElementById('product-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = {
        name: e.target.name.value,
        price: Number(e.target.price.value),
        stock: Number(e.target.stock.value),
        category: e.target.category.value,
        description: e.target.description.value,
        imageKeywords: {
            'Electronics': 'tech,gadget',
            'Clothing': 'clothing,fashion',
            'Home': 'furniture,decor',
            'Accessories': 'fashion,accessories',
            'Sports': 'sports,fitness',
            'Beauty': 'makeup,cosmetics,skincare'
        },
        imageUrl: state.editingProduct ? state.editingProduct.imageUrl : `https://loremflickr.com/400/400/${(imageKeywords[e.target.category.value] || e.target.category.value).split(',')[0]}?lock=${Date.now()}`
    };

    // Validation Simple
    if (!formData.name || !formData.price || !formData.stock || !formData.category) {
        alert("Please fill all required fields");
        return;
    }

    if (state.editingProduct) {
        handleUpdateProduct({ ...state.editingProduct, ...formData });
    } else {
        handleAddProduct(formData);
    }
});

// Search Debounce
let searchTimeout;
document.getElementById('search-input').addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        state.searchQuery = e.target.value;
        state.currentPage = 1;
        renderApp();
    }, 500);
});

// Init
state.products = generateMockProducts();
renderApp();
