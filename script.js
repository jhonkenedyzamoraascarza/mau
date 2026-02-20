/* ========================================
   MAU — Scroll Animations & Interactions
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Intersection Observer for fade-in-up elements ----
    const fadeElements = document.querySelectorAll('.fade-in-up');

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(el => fadeObserver.observe(el));

    // ---- Intersection Observer for image transitions ----
    const imageTransitions = document.querySelectorAll('.image-transition');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, {
        threshold: 0.2
    });

    imageTransitions.forEach(el => imageObserver.observe(el));

    // ---- Subtle parallax on image transitions ----
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateParallax();
                ticking = false;
            });
            ticking = true;
        }
    });

    function updateParallax() {
        const scrollY = window.scrollY;
        
        imageTransitions.forEach(section => {
            const rect = section.getBoundingClientRect();
            const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
            const parallaxAmount = centerOffset * 0.08;

            const img = section.querySelector('img');
            if (img && Math.abs(rect.top) < window.innerHeight * 1.5) {
                img.style.transform = `scale(1.05) translateY(${parallaxAmount}px)`;
            }
        });
    }

    // ---- Smooth scroll for hero arrow ----
    const scrollArrow = document.querySelector('.scroll-indicator');
    if (scrollArrow) {
        scrollArrow.addEventListener('click', () => {
            const firstLetter = document.querySelector('#trans1');
            if (firstLetter) {
                firstLetter.scrollIntoView({ behavior: 'smooth' });
            }
        });
        scrollArrow.style.cursor = 'pointer';
    }

    // ---- Add sparkle effect on letter cards hover ----
    document.querySelectorAll('.letter-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = `
                0 8px 40px rgba(107, 58, 42, 0.12),
                0 1px 3px rgba(107, 58, 42, 0.08),
                inset 0 1px 0 rgba(255, 255, 255, 0.9),
                0 0 30px rgba(196, 114, 92, 0.1)
            `;
            card.style.transform = 'translateY(-3px)';
            card.style.transition = 'all 0.4s ease';
        });

        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '';
            card.style.transform = '';
        });
    });

    // ---- Trigger hero animations immediately ----
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.classList.add('visible');
    }
});
