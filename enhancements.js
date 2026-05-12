// ENHANCED FEATURES AND OPTIMIZATIONS
// ==========================================

// ==========================================
// LAZY LOADING FOR IMAGES
// ==========================================
function initLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ==========================================
// ANALYTICS TRACKING
// ==========================================
function trackEvent(eventName, eventData = {}) {
    if (window.gtag) {
        gtag('event', eventName, eventData);
    }
    console.log(`Event tracked: ${eventName}`, eventData);
}

// Track page views
document.addEventListener('DOMContentLoaded', () => {
    trackEvent('page_view', {
        page_title: document.title,
        page_location: window.location.href
    });
});

// Track button clicks
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('button_click', {
            button_text: btn.innerText,
            button_id: btn.id || 'unknown'
        });
    });
});

// ==========================================
// FORM VALIDATION
// ==========================================
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input, textarea');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }

        // Email validation
        if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                input.classList.add('error');
                isValid = false;
            }
        }

        // Phone validation
        if (input.type === 'tel') {
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(input.value) || input.value.replace(/\D/g, '').length < 10) {
                input.classList.add('error');
                isValid = false;
            }
        }
    });

    return isValid;
}

// ==========================================
// PERFORMANCE MONITORING
// ==========================================
function initPerformanceMonitoring() {
    if ('PerformanceObserver' in window) {
        const perfObserver = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                console.log(`Performance: ${entry.name} took ${entry.duration}ms`);
            }
        });

        perfObserver.observe({ entryTypes: ['measure', 'navigation'] });
    }
}

// ==========================================
// ACCESSIBILITY ENHANCEMENTS
// ==========================================
function initAccessibility() {
    // Add skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    document.body.insertBefore(skipLink, document.body.firstChild);

    // Ensure all interactive elements are keyboard accessible
    document.querySelectorAll('button, a, input').forEach(el => {
        if (!el.getAttribute('tabindex')) {
            el.setAttribute('tabindex', '0');
        }
    });

    // Add ARIA labels where needed
    document.getElementById('cartIcon')?.setAttribute('aria-label', 'Shopping cart');
    document.getElementById('chatbotIcon')?.setAttribute('aria-label', 'Chat with us');
    document.getElementById('themeToggle')?.setAttribute('aria-label', 'Toggle theme');
}

// ==========================================
// NOTIFICATION SYSTEM ENHANCEMENT
// ==========================================
function showNotification(message, type = 'success', duration = 3000) {
    const notif = document.getElementById('notification');
    if (!notif) return;

    notif.textContent = message;
    notif.className = `notification ${type}`;
    notif.style.display = 'block';

    setTimeout(() => {
        notif.style.display = 'none';
    }, duration);
}

// ==========================================
// SMOOTH SCROLL BEHAVIOR
// ==========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#home') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==========================================
// DEBOUNCE FUNCTION
// ==========================================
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

// ==========================================
// THROTTLE FUNCTION
// ==========================================
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ==========================================
// INITIALIZE ALL ENHANCEMENTS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initLazyLoading();
    initPerformanceMonitoring();
    initAccessibility();
    initSmoothScroll();

    console.log('✅ All enhancements initialized');
});

// Export functions for use in other scripts
window.ArEvEvent = {
    trackEvent,
    validateForm,
    showNotification,
    debounce,
    throttle
};