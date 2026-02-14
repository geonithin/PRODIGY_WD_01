/* ============================================================
   PRODIGY — Fixed Navigation Menu
   Script: scroll-aware class toggling
   ============================================================ */

(function () {
    'use strict';

    /** @type {HTMLElement} */
    const navbar = document.getElementById('navbar');

    /** Scroll‑distance threshold (in pixels) before toggling style */
    const SCROLL_THRESHOLD = 50;

    /**
     * Add or remove the "scrolled" class on the navbar
     * based on the current vertical scroll position.
     */
    function handleScroll() {
        if (window.scrollY > SCROLL_THRESHOLD) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    // Run once on load in case the page is already scrolled
    handleScroll();

    // Listen for scroll events
    window.addEventListener('scroll', handleScroll, { passive: true });
})();
