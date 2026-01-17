// ===================================
// SMOOTH SCROLLING FUNCTIONALITY
// ===================================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offset = 80; // Offset for fixed headers if any
        const elementPosition = section.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// ===================================
// IMAGE GALLERY FUNCTIONALITY
// ===================================
function changeImage(thumbnail, imageSrc) {
    // Update main image
    const mainImage = document.getElementById('mainImage');
    if (mainImage) {
        // Add fade effect (optimized for performance)
        mainImage.style.opacity = '0';

        setTimeout(() => {
            mainImage.src = imageSrc;
            mainImage.style.opacity = '1';
        }, 150); // Reduced from 200ms for snappier feel
    }

    // Update active thumbnail
    const thumbnails = document.querySelectorAll('.thumb-item');
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    thumbnail.classList.add('active');
}

function slideThumbnails(direction) {
    const container = document.querySelector('.thumbnails-row');
    const scrollAmount = 200; // Scroll by 200px
    if (container) {
        container.scrollBy({
            left: direction * scrollAmount,
            behavior: 'smooth'
        });
    }
}

// Touch swipe support for mobile
function initThumbnailSwipe() {
    const container = document.querySelector('.thumbnails-row');
    if (!container) return;

    let startX = 0;
    let scrollLeft = 0;
    let isDown = false;

    container.addEventListener('touchstart', (e) => {
        isDown = true;
        startX = e.touches[0].pageX - container.offsetLeft;
        scrollLeft = container.scrollLeft;
    }, { passive: true });

    container.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        const x = e.touches[0].pageX - container.offsetLeft;
        const walk = (x - startX) * 2;
        container.scrollLeft = scrollLeft - walk;
    }, { passive: true });

    container.addEventListener('touchend', () => {
        isDown = false;
    }, { passive: true });
}

// ===================================
// SCROLL ANIMATIONS
// ===================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe review cards
    const reviewCards = document.querySelectorAll('.review-card');
    reviewCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe trust items
    const trustItems = document.querySelectorAll('.trust-item');
    trustItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });
}

// ===================================
// COUNTDOWN TIMER (Optional)
// ===================================
function initCountdown() {
    const countdownElement = document.getElementById('countdown');
    if (!countdownElement) return;

    // Set countdown to 24 hours from now
    const endTime = new Date().getTime() + (24 * 60 * 60 * 1000);

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = endTime - now;

        if (distance < 0) {
            countdownElement.innerHTML = "OFFER EXPIRED";
            return;
        }

        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownElement.innerHTML = `${hours}h ${minutes}m ${seconds}s`;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ===================================
// PARALLAX EFFECT FOR HERO
// ===================================
// Parallax removed to fix layout overlap issues

// ===================================
// STICKY HEADER EFFECT (Optional)
// ===================================
function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// ===================================
// ADD TO CART FUNCTIONALITY
// ===================================
function addToCart() {
    // This is a placeholder for actual cart functionality
    // You would integrate with your e-commerce platform here

    const button = document.querySelector('.buy-now-btn-large') || document.querySelector('.buy-now-btn');
    const originalText = button.textContent;

    button.textContent = 'Adding to Cart...';
    button.disabled = true;

    setTimeout(() => {
        button.textContent = '✓ Added to Cart!';
        button.style.background = '#48bb78';

        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            button.style.background = '';
        }, 2000);
    }, 1000);
}

// ===================================
// PRODUCT IMAGE ZOOM (Optional Enhancement)
// ===================================
function initImageZoom() {
    const mainImage = document.getElementById('mainImage');
    if (!mainImage) return;

    mainImage.addEventListener('click', () => {
        // Create modal for zoomed image
        const modal = document.createElement('div');
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <img src="${mainImage.src}" alt="Zoomed product image">
                <button class="close-modal">&times;</button>
            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        // Close modal functionality
        const closeBtn = modal.querySelector('.close-modal');
        const overlay = modal.querySelector('.modal-overlay');

        closeBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });

        function closeModal() {
            modal.remove();
            document.body.style.overflow = '';
        }
    });
}

// ===================================
// FORM VALIDATION (if you add a form)
// ===================================
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
    });

    return isValid;
}

// ===================================
// ANALYTICS TRACKING (Placeholder)
// ===================================
function trackEvent(eventName, eventData = {}) {
    // Placeholder for analytics tracking
    // Integrate with Google Analytics, Facebook Pixel, etc.
    console.log('Event tracked:', eventName, eventData);

    // Example: Google Analytics
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', eventName, eventData);
    // }
}

// Track CTA clicks
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', () => {
        trackEvent('cta_click', {
            button_text: button.textContent,
            button_location: button.closest('section')?.id || 'unknown'
        });
    });
});

// ===================================
// LAZY LOADING IMAGES
// ===================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ===================================
// ACCORDIONS FUNCTIONALITY
// ===================================
function initAccordions() {
    const headers = document.querySelectorAll('.accordion-header');
    headers.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;

            // Close other accordions
            headers.forEach(otherHeader => {
                if (otherHeader !== header) {
                    otherHeader.classList.remove('active');
                    otherHeader.nextElementSibling.style.maxHeight = null;
                }
            });

            header.classList.toggle('active');
            if (header.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });
}

// ===================================
// REVIEWS DRAG SCROLL
// ===================================
function initReviewsDragScroll() {
    const slider = document.querySelector('.reviews-grid');
    if (!slider) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.classList.add('active');
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.classList.remove('active');
    });

    slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.classList.remove('active');
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2.5; // Walk multiplier
        slider.scrollLeft = scrollLeft - walk;
    });
}

// ===================================
// INITIALIZE ALL FUNCTIONS
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize scroll animations
    initScrollAnimations();

    // Parallax effect removed

    // Initialize countdown if element exists
    initCountdown();

    // Initialize sticky header if element exists
    initStickyHeader();

    // Initialize image zoom
    initImageZoom();

    // Initialize lazy loading
    initLazyLoading();

    // Initialize Accordions
    initAccordions();

    // Initialize Reviews Drag Scroll
    initReviewsDragScroll();

    // Initialize Thumbnail Swipe for Mobile
    initThumbnailSwipe();

    // Add click handler to buy now buttons
    const buyButtons = document.querySelectorAll('.buy-now-btn');
    buyButtons.forEach(button => {
        button.addEventListener('click', addToCart);
    });

    console.log('Landing page initialized successfully!');
});

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================
// Debounce function for scroll events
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

// Throttle function for resize events
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
