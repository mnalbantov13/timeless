// ============================================
// LA LOCANDA DEL TEMPIO - JAVASCRIPT
// ============================================

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initBookingForm();
    initSmoothScroll();
    initMobileNav();
});

// ============================================
// BOOKING FORM VALIDATION & SUBMISSION
// ============================================

function initBookingForm() {
    const form = document.getElementById('bookingForm');
    
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        if (!validateBookingForm()) {
            return;
        }

        // Collect form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            guests: document.getElementById('guests').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            preferences: document.getElementById('preferences').value
        };

        // In production, send this to a backend service
        console.log('Booking submitted:', formData);
        
        // Show confirmation message
        showSuccessMessage(form);
        
        // Reset form after 2 seconds
        setTimeout(() => {
            form.reset();
            removeSuccessMessage(form);
        }, 2000);
    });

    // Set minimum date to today
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

function validateBookingForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const guests = document.getElementById('guests').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    // Check required fields
    if (!name || !email || !phone || !guests || !date || !time) {
        showErrorMessage('Please fill in all required fields.');
        return false;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showErrorMessage('Please enter a valid email address.');
        return false;
    }

    // Validate phone format (basic)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone) || phone.length < 8) {
        showErrorMessage('Please enter a valid phone number.');
        return false;
    }

    // Validate date (not in past)
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        showErrorMessage('Please select a future date.');
        return false;
    }

    return true;
}

function showSuccessMessage(form) {
    // Remove any existing messages
    removeSuccessMessage(form);
    removeErrorMessage(form);

    const successMsg = document.createElement('div');
    successMsg.className = 'form-message success-message';
    successMsg.innerHTML = `
        <strong>✓ Reservation Confirmed!</strong><br>
        A confirmation email will be sent to ${document.getElementById('email').value} shortly.
        Our team will contact you if any adjustments are needed.
    `;
    
    form.insertBefore(successMsg, form.firstChild);
    successMsg.style.animation = 'slideIn 0.3s ease';
}

function showErrorMessage(message) {
    // Find or create error container
    let errorContainer = document.querySelector('.form-error-container');
    
    if (!errorContainer) {
        errorContainer = document.createElement('div');
        errorContainer.className = 'form-error-container';
        const form = document.getElementById('bookingForm');
        form.insertBefore(errorContainer, form.firstChild);
    }

    errorContainer.innerHTML = `
        <strong>⚠ Error:</strong> ${message}
    `;
    errorContainer.style.display = 'block';
    errorContainer.style.animation = 'slideIn 0.3s ease';
}

function removeSuccessMessage(form) {
    const msg = form.querySelector('.success-message');
    if (msg) msg.remove();
}

function removeErrorMessage(form) {
    const msg = form.querySelector('.form-error-container');
    if (msg) msg.remove();
}

// ============================================
// SMOOTH SCROLL ENHANCEMENT
// ============================================

function initSmoothScroll() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just '#'
            if (href === '#') return;

            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Update URL without page scroll
                window.history.pushState(null, null, href);
            }
        });
    });
}

// ============================================
// MOBILE NAVIGATION
// ============================================

function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

// ============================================
// LAZY LOAD IMAGES
// ============================================

function initLazyLoadImages() {
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');
        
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

        images.forEach(img => imageObserver.observe(img));
    }
}

// ============================================
// TRACK USER INTERACTIONS FOR ANALYTICS
// ============================================

function trackEvent(eventName, eventData = {}) {
    // This function can be used to send events to Google Analytics
    // or any other analytics service you choose
    if (window.gtag) {
        gtag('event', eventName, eventData);
    }
    
    console.log(`Event tracked: ${eventName}`, eventData);
}

// Track CTA clicks
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const buttonText = this.textContent;
        trackEvent('cta_click', {
            button_text: buttonText,
            section: this.closest('section')?.id || 'unknown'
        });
    });
});

// Track form submission
document.getElementById('bookingForm')?.addEventListener('submit', function() {
    trackEvent('booking_form_submitted');
});

// ============================================
// HANDLE DYNAMIC AVAILABILITY CHECK
// ============================================

function checkTableAvailability() {
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;

    if (!date || !time || !guests) return;

    // This is a placeholder - in production, call your backend API
    console.log(`Checking availability for ${guests} guests on ${date} at ${time}`);
    
    // Simulate checking availability (replace with real API call)
    // Example: GET /api/availability?date=YYYY-MM-DD&time=HH:MM&guests=N
}

// Trigger availability check when form inputs change
if (document.getElementById('bookingForm')) {
    ['date', 'time', 'guests'].forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', checkTableAvailability);
        }
    });
}

// ============================================
// ADD GOOGLE ANALYTICS (Replace with your ID)
// ============================================

// Uncomment and replace 'G-XXXXXXXXXX' with your Google Analytics ID
/*
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XXXXXXXXXX');
*/

// ============================================
// COOKIE CONSENT BANNER (Optional)
// ============================================

function initCookieConsent() {
    // Check if user has already consented
    const hasConsented = localStorage.getItem('cookieConsent');
    
    if (!hasConsented) {
        // Show cookie banner
        showCookieBanner();
    }
}

function showCookieBanner() {
    const banner = document.createElement('div');
    banner.id = 'cookieBanner';
    banner.className = 'cookie-banner';
    banner.innerHTML = `
        <p>We use cookies to enhance your experience. By continuing to browse, you agree to our use of cookies.</p>
        <button id="acceptCookies" class="btn btn-small">Accept</button>
        <button id="rejectCookies" class="btn btn-secondary btn-small">Decline</button>
    `;
    document.body.appendChild(banner);

    document.getElementById('acceptCookies').addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'true');
        banner.remove();
    });

    document.getElementById('rejectCookies').addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'false');
        banner.remove();
    });
}

// ============================================
// INITIALIZE COOKIE CONSENT
// ============================================

// Uncomment the line below to enable cookie consent banner
// initCookieConsent();

// ============================================
// UTILITY: FORMAT PHONE NUMBER
// ============================================

function formatPhoneNumber(input) {
    const phoneInput = document.getElementById(input);
    if (!phoneInput) return;

    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        // Format based on length (this is a simple example for international format)
        if (value.length > 3 && value.length <= 6) {
            value = value.slice(0, 3) + ' ' + value.slice(3);
        } else if (value.length > 6) {
            value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6, 10);
        }
        
        e.target.value = value;
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add visible class with a small delay for smooth effect
                requestAnimationFrame(() => {
                    entry.target.classList.add('fade-in-visible');
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Add parallax effect to hero section
    initParallaxEffect();
}

// Simple parallax effect for hero
function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    let ticking = false;

    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                const scrolled = window.pageYOffset;
                const heroHeight = hero.offsetHeight;

                if (scrolled < heroHeight) {
                    const opacity = 1 - (scrolled / heroHeight) * 0.5;
                    const translateY = scrolled * 0.3;

                    const heroContent = hero.querySelector('.hero-content');
                    if (heroContent) {
                        heroContent.style.opacity = Math.max(opacity, 0.3);
                        heroContent.style.transform = `translateY(${translateY}px)`;
                    }
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

// Initialize scroll animations
initScrollAnimations();

// ============================================
// UTILITY: ACTIVE NAV LINK ON SCROLL
// ============================================

function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    window.addEventListener('scroll', () => {
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
}

// Uncomment to enable active nav link highlighting
initActiveNavLink();
