/**
 * Main Application Logic
 * Handles global state, routing (hash-based), and basic interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            // Very simple mobile menu logic for vanilla JS
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'white';
                navLinks.style.padding = '1rem';
                navLinks.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)';
            }
        });
    }

    // 2. Header Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.05)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // 3. Simple Router Logic (Show/Hide sections based on hash)
    const customizerMount = document.getElementById('customizer-mount');
    const mugCustomizerMount = document.getElementById('mugcustomizer-mount');
    const categoriesMount = document.getElementById('categories-mount');
    const trackOrderMount = document.getElementById('track-order-mount');
    const heroSection = document.querySelector('.hero');
    const trendingSection = document.querySelector('.trending-section');
    const featuredSection = document.querySelector('.featured-section');

    const simplePages = {
        '#tshirts': document.getElementById('tshirts-page'),
        '#mugs': document.getElementById('mugs-page'),
        '#mobile-cases': document.getElementById('mobile-cases-page'),
        '#hoodies': document.getElementById('hoodies-page'),
        '#contact-us': document.getElementById('contact-us-page'),
        '#faqs': document.getElementById('faqs-page'),
        '#shipping-policy': document.getElementById('shipping-policy-page'),
        '#returns': document.getElementById('returns-page'),
        '#about-us': document.getElementById('about-us-page'),
        '#bulk-orders': document.getElementById('bulk-orders-page'),
        '#privacy-policy': document.getElementById('privacy-policy-page')
    };

    function handleRoute() {
        const hash = window.location.hash;

        // Reset navigation active states
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));

        // Hide all page sections by default
        if (heroSection) heroSection.style.display = 'none';
        if (trendingSection) trendingSection.style.display = 'none';
        if (featuredSection) featuredSection.style.display = 'none';
        if (trackOrderMount) trackOrderMount.style.display = 'none';
        if (categoriesMount) categoriesMount.style.display = 'none';
        if (customizerMount) customizerMount.style.display = 'none';
        if (mugCustomizerMount) mugCustomizerMount.style.display = 'none';

        Object.values(simplePages).forEach(page => {
            if (page) page.style.display = 'none';
        });

        if (hash.startsWith('#customizer') && !hash.startsWith('#mugcustomizer')) {
            // Show customizer (tshirts, etc.)
            if (customizerMount) {
                customizerMount.style.display = 'block';
                window.dispatchEvent(new Event('app:enter-customizer'));
            }
            window.scrollTo(0, 0);

        } else if (hash.startsWith('#mugcustomizer')) {
            // Show mug customizer
            if (mugCustomizerMount) {
                mugCustomizerMount.style.display = 'block';
                window.dispatchEvent(new Event('app:enter-mugcustomizer'));
            }
            window.scrollTo(0, 0);

        } else if (hash === '#categories') {
            // Show Categories page
            if (categoriesMount) categoriesMount.style.display = 'block';

            const catLink = document.querySelector('.nav-links a[href="#categories"]');
            if (catLink) catLink.classList.add('active');
            window.scrollTo(0, 0);

        } else if (hash === '#track-order') {
            // Show track order
            if (trackOrderMount) trackOrderMount.style.display = 'block';

            // highlight nav item
            const trackLink = document.querySelector('.nav-links a[href="#track-order"]');
            if (trackLink) trackLink.classList.add('active');
            window.scrollTo(0, 0);

        } else if (simplePages[hash]) {
            // Show specific simple page (Products, Support, Company)
            simplePages[hash].style.display = 'block';
            window.scrollTo(0, 0);

        } else {
            // Show main content (Home / Default)
            if (heroSection) heroSection.style.display = 'block';
            if (trendingSection) trendingSection.style.display = 'block';
            if (featuredSection) featuredSection.style.display = 'block';

            // highlight home
            const homeLink = document.querySelector('.nav-links a[href="#"]');
            if (homeLink) homeLink.classList.add('active');
            window.scrollTo(0, 0);
        }
    }

    // Listen for route changes
    window.addEventListener('hashchange', handleRoute);

    // Initial route check
    handleRoute();

    // 4. Track Order Logic
    const trackForm = document.getElementById('track-order-form');
    const trackResult = document.getElementById('track-result');
    const displayOrderId = document.getElementById('display-order-id');

    if (trackForm && trackResult) {
        trackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const orderId = document.getElementById('order-id').value;
            const email = document.getElementById('order-email').value;

            if (orderId && email) {
                // Mock API call delay
                const submitBtn = trackForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerText;
                submitBtn.innerText = 'Tracking...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;

                    displayOrderId.innerText = '#' + orderId;
                    trackResult.style.display = 'block';
                }, 800);
            }
        });
    }
});
