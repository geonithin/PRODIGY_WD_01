/**
 * Feature Efficiency Optimization:
 * 1. Throttled scroll listener for visual style toggling.
 * 2. IntersectionObserver for section highlighting (avoids continuous calculation).
 */

const throttle = (func, limit) => {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');
    const scrollThreshold = 50;

    // --- 1. Efficient Style Toggling (Throttled) ---
    const handleScroll = () => {
        if (window.scrollY > scrollThreshold) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    };

    window.addEventListener('scroll', throttle(handleScroll, 50));
    handleScroll(); // Initial check

    // --- 2. Highly Efficient Section Highlighting (IntersectionObserver) ---
    // This architectural pattern is superior to scroll listeners as it 
    // offloads intersection detection to the browser's optimized engine.
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -70% 0px', // Trigger when section is in top-middle of view
        threshold: 0
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');

                navItems.forEach(item => {
                    item.classList.remove('active');
                    item.removeAttribute('aria-current');

                    if (item.getAttribute('href') === `#${id}`) {
                        item.classList.add('active');
                        item.setAttribute('aria-current', 'page');
                    }
                });
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => observer.observe(section));
});
