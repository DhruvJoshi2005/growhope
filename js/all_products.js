// All Products Page JavaScript

// Products data array - Add your actual product data here
const allProducts = [
    {
        id: 1,
        name: "CalHope-Advance",
        description: "Liquid Feed Supplement of Minerals & Vitamins for Cattle Feeding",
        image: "img/products/product1.jpg",
        category: "livestock",
        link: "products/product1.html"
    },
    {
        id: 2,
        name: "ZigroLiv",
        description: "Potent Liver Tonic",
        image: "img/products/product2.jpg",
        category: "livestock",
        link: "products/product2.html"
    },
    {
        id: 3,
        name: "Grobolite",
        description: "Pre calving Supplement for Pregnant Animals",
        image: "img/products/product3.jpg",
        category: "livestock",
        link: "products/product3.html"
    },
    {
        id: 4,
        name: "UltroStay",
        description: "Ecobolic, Uterine Stimulant Cum Cleanser",
        image: "img/products/product4.jpg",
        category: "livestock",
        link: "products/product4.html"
    },
    {
        id: 5,
        name: "EnerWell",
        description: "High Energy Supplement for Pre & Post Calving Period",
        image: "img/products/product5.jpg",
        category: "livestock",
        link: "products/product5.html"
    },
    {
        id: 6,
        name: "PETAMIN",
        description: "Multi Vitamin, Multi Mineral & Amino Acid Tonic",
        image: "img/products/product6.jpg",
        category: "pets",
        link: "products/product6.html"
    },
    {
        id: 7,
        name: "Bovirich H",
        description: "Liquid supplement of Vitamins For Cattle & Poultry Feeding",
        image: "img/products/product7.jpg",
        category: "poultry",
        link: "products/product7.html"
    },
    {
        id: 8,
        name: "Paw-Liv",
        description: "Liver Tonic & Appetizer",
        image: "img/products/product8.jpg",
        category: "pets",
        link: "products/product8.html"
    },
    {
        id: 9,
        name: "VitaBoost Pro",
        description: "Advanced Multi-Vitamin Complex for Livestock",
        image: "img/products/product9.jpg",
        category: "livestock",
        link: "products/product9.html"
    },
    {
        id: 10,
        name: "EquiStrong",
        description: "Comprehensive Health Supplement for Horses",
        image: "img/products/product10.jpg",
        category: "equine",
        link: "products/product10.html"
    },
    {
        id: 11,
        name: "PoultryMax",
        description: "Growth Promoter for Broiler Chickens",
        image: "img/products/product11.jpg",
        category: "poultry",
        link: "products/product11.html"
    },
    {
        id: 12,
        name: "MilkEnhancer",
        description: "Milk Production Booster for Dairy Cows",
        image: "img/products/product12.jpg",
        category: "livestock",
        link: "products/product12.html"
    },
    {
        id: 13,
        name: "PetVitality",
        description: "Complete Wellness Formula for Dogs & Cats",
        image: "img/products/product13.jpg",
        category: "pets",
        link: "products/product13.html"
    },
    {
        id: 14,
        name: "LayerPro",
        description: "Egg Production Optimizer for Layer Hens",
        image: "img/products/product14.jpg",
        category: "poultry",
        link: "products/product14.html"
    },
    {
        id: 15,
        name: "HorseVital",
        description: "Joint Care and Mobility Support for Equines",
        image: "img/products/product15.jpg",
        category: "equine",
        link: "products/product15.html"
    },
    {
        id: 16,
        name: "CattleGuard",
        description: "Immunity Booster for All Cattle Types",
        image: "img/products/product16.jpg",
        category: "livestock",
        link: "products/product16.html"
    },
    {
        id: 17,
        name: "PetDigest",
        description: "Digestive Health Supplement for Pets",
        image: "img/products/product17.jpg",
        category: "pets",
        link: "products/product17.html"
    },
    {
        id: 18,
        name: "PoultryShield",
        description: "Disease Prevention Formula for Poultry",
        image: "img/products/product18.jpg",
        category: "poultry",
        link: "products/product18.html"
    }
];

// Global variables
let filteredProducts = [...allProducts];
let currentDisplayedProducts = [];
let productsPerPage = 9;
let currentPage = 1;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Hide loader
    setTimeout(() => {
        document.getElementById('loader').style.display = 'none';
    }, 1000);
    
    // Initialize page
    initializePage();
    setupEventListeners();
    displayProducts();
    updateProductCount();
});

// Initialize page animations and observers
function initializePage() {
    // Initialize scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe all fade-in sections
    document.querySelectorAll('.fade-in-section').forEach((el) => {
        observer.observe(el);
    });

    // Animate page header
    setTimeout(() => {
        document.querySelector('.page-header').classList.add('visible');
    }, 200);
}

// Setup all event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }

    // Filter functionality
    const categoryFilter = document.getElementById('categoryFilter');
    const sortBy = document.getElementById('sortBy');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', handleFilter);
    }
    
    if (sortBy) {
        sortBy.addEventListener('change', handleSort);
    }

    // Load more functionality
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreProducts);
    }

    // Smooth scrolling for anchor links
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
}

// Search functionality
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredProducts = [...allProducts];
    } else {
        filteredProducts = allProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply current filters
    applyFilters();
    resetPagination();
    displayProducts();
    updateProductCount();
    
    // Add search animation
    const searchBox = document.querySelector('.search-box');
    searchBox.classList.add('searching');
    setTimeout(() => {
        searchBox.classList.remove('searching');
    }, 300);
}

// Category filter functionality
function handleFilter() {
    applyFilters();
    resetPagination();
    displayProducts();
    updateProductCount();
}

// Sort functionality
function handleSort() {
    const sortValue = document.getElementById('sortBy').value;
    
    switch (sortValue) {
        case 'name-asc':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'category':
            filteredProducts.sort((a, b) => a.category.localeCompare(b.category));
            break;
        default:
            // Default order
            filteredProducts = filteredProducts.sort((a, b) => a.id - b.id);
    }
    
    resetPagination();
    displayProducts();
}

// Apply category filters
function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    // Start with all products
    let filtered = [...allProducts];
    
    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply category filter
    if (categoryFilter !== 'all') {
        filtered = filtered.filter(product => product.category === categoryFilter);
    }
    
    filteredProducts = filtered;
}

// Reset pagination
function resetPagination() {
    currentPage = 1;
    currentDisplayedProducts = [];
}

// Display products
function displayProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const noResults = document.getElementById('noResults');
    const loadMoreContainer = document.getElementById('loadMoreContainer');
    
    if (filteredProducts.length === 0) {
        // Show no results
        productsGrid.style.display = 'none';
        noResults.style.display = 'block';
        loadMoreContainer.style.display = 'none';
        return;
    }
    
    // Hide no results
    productsGrid.style.display = 'grid';
    noResults.style.display = 'none';
    
    // Calculate products to show
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = filteredProducts.slice(0, endIndex);
    
    // Clear grid and add products
    productsGrid.innerHTML = '';
    
    productsToShow.forEach((product, index) => {
        const productCard = createProductCard(product, index);
        productsGrid.appendChild(productCard);
    });
    
    // Update current displayed products
    currentDisplayedProducts = productsToShow;
    
    // Show/hide load more button
    if (endIndex >= filteredProducts.length) {
        loadMoreContainer.style.display = 'none';
    } else {
        loadMoreContainer.style.display = 'block';
    }
    
    // Initialize product images
    setTimeout(() => {
        initializeProductImages();
    }, 100);
}

// Create product card HTML
function createProductCard(product, index) {
    const card = document.createElement('div');
    card.className = 'product-card-all';
    card.style.animationDelay = `${(index % productsPerPage) * 0.1}s`;
    
    card.innerHTML = `
        <div class="product-image-all">
            <img src="${product.image}" alt="${product.name} Product" class="product-img-all" loading="lazy">
        </div>
        <div class="product-info-all">
            <div>
                <div class="product-category">${getCategoryDisplayName(product.category)}</div>
                <h5>${product.name}</h5>
                <p>${product.description}</p>
            </div>
            <a href="${product.link}" class="btn-view-details-all">View Details</a>
        </div>
    `;
    
    return card;
}

// Get display name for category
function getCategoryDisplayName(category) {
    const categoryNames = {
        'livestock': 'Livestock',
        'poultry': 'Poultry',
        'pets': 'Pets',
        'equine': 'Equine'
    };
    return categoryNames[category] || category;
}

// Load more products
function loadMoreProducts() {
    currentPage++;
    displayProducts();
    updateProductCount();
    
    // Animate load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    loadMoreBtn.classList.add('loading');
    setTimeout(() => {
        loadMoreBtn.classList.remove('loading');
    }, 500);
    
    // Scroll to new products
    setTimeout(() => {
        const newProducts = document.querySelectorAll('.product-card-all');
        if (newProducts.length > 0) {
            const scrollTarget = newProducts[Math.max(0, newProducts.length - productsPerPage)];
            scrollTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 100);
}

// Update product count
function updateProductCount() {
    const productCount = document.getElementById('productCount');
    if (productCount) {
        productCount.textContent = currentDisplayedProducts.length;
        
        // Animate count change
        productCount.style.transform = 'scale(1.2)';
        setTimeout(() => {
            productCount.style.transform = 'scale(1)';
        }, 200);
    }
}

// Clear all filters
function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('sortBy').value = 'default';
    
    filteredProducts = [...allProducts];
    resetPagination();
    displayProducts();
    updateProductCount();
    
    // Animate clear action
    const controls = document.querySelector('.products-controls');
    controls.style.transform = 'scale(0.98)';
    setTimeout(() => {
        controls.style.transform = 'scale(1)';
    }, 150);
}

// Make clearFilters globally available
window.clearFilters = clearFilters;

// Initialize product images with loading states
function initializeProductImages() {
    const productImages = document.querySelectorAll('.product-img-all');
    
    productImages.forEach(img => {
        // Add loading class initially
        img.classList.add('loading');
        
        // Handle successful image load
        img.addEventListener('load', function() {
            this.classList.remove('loading');
            this.classList.add('loaded');
        });
        
        // Handle image load error
        img.addEventListener('error', function() {
            console.log(`Failed to load image: ${this.src}`);
            this.classList.remove('loading');
            this.classList.add('error');
            
            // Create fallback placeholder
            const container = this.parentElement;
            const productName = this.alt.replace(' Product', '');
            
            // Create fallback div
            const fallback = document.createElement('div');
            fallback.className = 'product-placeholder-fallback-all';
            fallback.innerHTML = `
                <div class="fallback-icon-all">
                    <i class="fas fa-prescription-bottle-alt"></i>
                </div>
                <div class="fallback-text-all">${productName}</div>
            `;
            
            // Hide the image and show fallback
            this.style.display = 'none';
            container.appendChild(fallback);
        });
        
        // Trigger load event if image is already cached
        if (img.complete) {
            img.dispatchEvent(new Event('load'));
        }
    });
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add scroll animations for products
function addScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe all product cards
    document.querySelectorAll('.product-card-all').forEach((card) => {
        observer.observe(card);
    });
}

// Add hover effects to product cards
function addHoverEffects() {
    document.querySelectorAll('.product-card-all').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Add ripple effect to buttons
function addRippleEffect() {
    document.querySelectorAll('.btn-view-details-all, .btn-primary-custom').forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                position: absolute;
                border-radius: 50%;
                background: rgba(255,255,255,0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Handle window resize
window.addEventListener('resize', () => {
    // Adjust products per page based on screen size
    const oldProductsPerPage = productsPerPage;
    
    if (window.innerWidth <= 768) {
        productsPerPage = 6;
    } else if (window.innerWidth <= 1024) {
        productsPerPage = 8;
    } else {
        productsPerPage = 9;
    }
    
    // Re-display products if products per page changed
    if (oldProductsPerPage !== productsPerPage) {
        resetPagination();
        displayProducts();
        updateProductCount();
    }
});

// Scroll progress indicator
window.addEventListener('scroll', function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    // Create or update progress bar
    let progressBar = document.getElementById('scroll-progress');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.id = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
            z-index: 9999;
            transition: width 0.1s ease-out;
        `;
        document.body.appendChild(progressBar);
    }
    
    progressBar.style.width = scrolled + '%';
});

// Add CSS animation for ripple effect
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .searching {
        animation: searchPulse 0.3s ease;
    }
    
    @keyframes searchPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
    }
    
    .loading {
        animation: buttonLoading 0.5s ease;
    }
    
    @keyframes buttonLoading {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(0.95); }
    }
`;
document.head.appendChild(style);

// Initialize everything when page is fully loaded
window.addEventListener('load', function() {
    setTimeout(() => {
        addScrollAnimations();
        addHoverEffects();
        addRippleEffect();
    }, 500);
});