// Hide loader after page load
window.addEventListener('load', function() {
  document.getElementById('loader').style.display = 'none';
  
  // Initialize animations
  initializeAnimations();
  initializeProductSlider();
});

// Initialize scroll animations
function initializeAnimations() {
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

// Auto-advance carousel with custom animations
const carousel = new bootstrap.Carousel(document.getElementById('heroCarousel'), {
  interval: 4000,
  ride: 'carousel'
});

// Add animation classes to carousel captions when slide changes
document.getElementById('heroCarousel').addEventListener('slide.bs.carousel', function () {
  // Reset animations
  const captions = document.querySelectorAll('.carousel-caption h2, .carousel-caption p, .carousel-caption .mt-4');
  captions.forEach(caption => {
    caption.style.opacity = '0';
    caption.style.animation = 'none';
  });
});

document.getElementById('heroCarousel').addEventListener('slid.bs.carousel', function () {
  // Restart animations for active slide
  const activeSlide = document.querySelector('.carousel-item.active');
  const h2 = activeSlide.querySelector('.carousel-caption h2');
  const p = activeSlide.querySelector('.carousel-caption p');
  const buttons = activeSlide.querySelector('.carousel-caption .mt-4');
  
  setTimeout(() => {
    if (h2) h2.style.animation = 'slideInUp 1s ease-out 0.5s forwards';
    if (p) p.style.animation = 'slideInUp 1s ease-out 0.8s forwards';
    if (buttons) buttons.style.animation = 'slideInUp 1s ease-out 1.1s forwards';
  }, 100);
});

// Enhanced Products sliding functionality with smooth animations
let currentSlide = 0;
const productsPerView = window.innerWidth <= 768 ? 1 : (window.innerWidth <= 1024 ? 2 : 3);
let totalProducts = 0;
let maxSlides = 0;

function initializeProductSlider() {
  const slider = document.getElementById('productsSlider');
  if (!slider) return;
  
  const products = slider.querySelectorAll('.product-card-simple');
  totalProducts = products.length;
  maxSlides = Math.max(0, totalProducts - productsPerView);
  
  // Set initial position
  updateSliderPosition();
  
  // Add stagger animation to product cards
  products.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.classList.add('animate-fade-in');
  });
  
  // Initialize product images
  initializeProductImages();
  
  // Update progress bar
  updateProgressBar();
}

function slideProducts(direction) {
  if (direction === 'next' && currentSlide < maxSlides) {
    currentSlide++;
  } else if (direction === 'prev' && currentSlide > 0) {
    currentSlide--;
  }
  updateSliderPosition();
}

function updateSliderPosition() {
  const slider = document.getElementById('productsSlider');
  if (!slider) return;
  
  const cardWidth = window.innerWidth <= 640 ? 250 : (window.innerWidth <= 768 ? 280 : 330);
  const translateX = currentSlide * cardWidth;
  slider.style.transform = `translateX(-${translateX}px)`;
  
  updateArrowVisibility();
  updateProgressBar();
}

function updateArrowVisibility() {
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  if (prevBtn && nextBtn) {
    prevBtn.classList.toggle('disabled', currentSlide === 0);
    nextBtn.classList.toggle('disabled', currentSlide >= maxSlides);
  }
}

function updateProgressBar() {
  const progressBar = document.getElementById('progressBar');
  if (progressBar) {
    const progress = maxSlides === 0 ? 100 : ((currentSlide / maxSlides) * 100);
    progressBar.style.width = progress + '%';
  }
}

// Event Listeners for navigation buttons
document.addEventListener('DOMContentLoaded', function() {
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => slideProducts('prev'));
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => slideProducts('next'));
  }
});

// Touch/Swipe support
let startX = 0;
let isDragging = false;

document.addEventListener('DOMContentLoaded', function() {
  const slider = document.getElementById('productsSlider');
  
  if (slider) {
    slider.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    });

    slider.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
    });

    slider.addEventListener('touchend', (e) => {
      if (!isDragging) return;
      isDragging = false;
      
      const endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          slideProducts('next');
        } else {
          slideProducts('prev');
        }
      }
    });
  }
});

// Auto-slide functionality (optional)
let autoSlideInterval;

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    if (currentSlide >= maxSlides) {
      currentSlide = 0;
    } else {
      slideProducts('next');
    }
  }, 4000);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

// Add hover effect to navigation items
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px)';
  });
  
  link.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
});

// Add click animation to buttons
document.querySelectorAll('button, .btn, .btn-explore, .btn-view-details, .btn-primary-custom').forEach(btn => {
  btn.addEventListener('click', function(e) {
    // Create ripple effect
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255,255,255,0.6)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s linear';
    ripple.style.pointerEvents = 'none';
    
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// Add ripple animation keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Parallax effect for hero section
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const parallax = document.querySelector('.hero-carousel');
  if (parallax) {
    const speed = scrolled * 0.5;
    parallax.style.transform = `translateY(${speed}px)`;
  }
});

// Add scroll progress indicator
window.addEventListener('scroll', function() {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  
  // Create progress bar if it doesn't exist
  let progressBar = document.getElementById('scroll-progress');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: ${scrolled}%;
      height: 3px;
      background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
      z-index: 9999;
      transition: width 0.1s ease-out;
    `;
    document.body.appendChild(progressBar);
  } else {
    progressBar.style.width = scrolled + '%';
  }
});

// Image loading handling for product cards
function initializeProductImages() {
  const productImages = document.querySelectorAll('.product-img');
  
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
      fallback.className = 'product-placeholder-fallback';
      fallback.innerHTML = `
        <div class="fallback-icon">
          <i class="fas fa-prescription-bottle-alt"></i>
        </div>
        <div class="fallback-text">${productName}</div>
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

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeProductImages();
  initializeProductSlider();
  
  // Optional: Start auto-slide (uncomment to enable)
  // startAutoSlide();
  
  // Stop auto-slide on hover
  const container = document.querySelector('.products-container');
  if (container) {
    container.addEventListener('mouseenter', stopAutoSlide);
    container.addEventListener('mouseleave', () => {
      // Uncomment to re-enable auto-slide after hover
      // startAutoSlide();
    });
  }
});

// Handle window resize
window.addEventListener('resize', () => {
  initializeProductSlider();
});

// Make slideProducts function globally available for onclick handlers
window.slideProducts = slideProducts;