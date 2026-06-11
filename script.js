/* ============================================
   CHRIS THE MOBILE MECHANIC — SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // === SCROLL PROGRESS BAR ===
    const scrollProgress = document.getElementById('scrollProgress');
    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (scrollProgress) {
            scrollProgress.style.width = progress + '%';
        }
    }

    // === NAVBAR SCROLL ===
    const navbar = document.getElementById('navbar');
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    // === MOBILE MENU ===
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.contains('open');
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('open');
            mobileMenu.setAttribute('aria-hidden', isOpen ? 'true' : 'false');
            hamburger.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
            document.body.style.overflow = isOpen ? '' : 'hidden';
        });
        // Close on link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('open');
                mobileMenu.setAttribute('aria-hidden', 'true');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    // === OPEN/CLOSED INDICATOR ===
    const statusDot = document.querySelector('.status-dot');
    const statusText = document.querySelector('.status-text');
    function updateOpenStatus() {
        const now = new Date();
        const day = now.getDay();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const time = hours + minutes / 60;
        // Mon-Sat: 7AM-7PM
        const isOpen = day >= 1 && day <= 6 && time >= 7 && time < 19;
        if (statusDot && statusText) {
            statusDot.classList.add(isOpen ? 'open' : 'closed');
            statusText.textContent = isOpen ? 'Open Now' : 'Closed';
        }
    }
    updateOpenStatus();
    setInterval(updateOpenStatus, 60000);

    // === BACK TO TOP ===
    const backToTop = document.getElementById('backToTop');
    function handleBackToTop() {
        if (window.scrollY > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // === SCROLL EVENT HANDLER ===
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateScrollProgress();
                handleNavbarScroll();
                handleBackToTop();
                ticking = false;
            });
            ticking = true;
        }
    });

    // === SCROLL REVEAL ANIMATIONS ===
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealElements.forEach(el => revealObserver.observe(el));

    // === SAVINGS COUNTER ANIMATION ===
    const savingsCounter = document.getElementById('savingsCounter');
    if (savingsCounter) {
        let counted = false;
        const savingsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counted) {
                    counted = true;
                    animateCounter(savingsCounter, 0, 250, 1500, '$');
                }
            });
        }, { threshold: 0.5 });
        savingsObserver.observe(savingsCounter);
    }

    function animateCounter(element, start, end, duration, prefix = '') {
        const startTime = performance.now();
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (end - start) * eased);
            element.textContent = prefix + current;
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        requestAnimationFrame(update);
    }

    // === FORM VALIDATION ===
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Clear previous errors
            contactForm.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
            contactForm.querySelectorAll('.form-error').forEach(el => el.textContent = '');

            // Name
            const name = document.getElementById('name');
            if (!name.value.trim()) {
                showError(name, 'name-error', 'Please enter your name');
                isValid = false;
            }

            // Phone
            const phone = document.getElementById('phone');
            const phoneVal = phone.value.replace(/\D/g, '');
            if (!phoneVal || phoneVal.length < 10) {
                showError(phone, 'phone-error', 'Please enter a valid phone number');
                isValid = false;
            }

            // Location
            const location = document.getElementById('location');
            if (!location.value.trim()) {
                showError(location, 'location-error', 'Please enter your location');
                isValid = false;
            }

            if (isValid) {
                contactForm.style.display = 'none';
                formSuccess.classList.add('show');
            }
        });
    }

    function showError(input, errorId, message) {
        input.classList.add('error');
        const errorEl = document.getElementById(errorId);
        if (errorEl) errorEl.textContent = message;
    }

    // === SMOOTH SCROLL FOR ANCHOR LINKS ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navHeight = navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });

    // === INITIAL CALLS ===
    updateScrollProgress();
    handleNavbarScroll();
});
