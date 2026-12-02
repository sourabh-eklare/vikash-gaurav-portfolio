// ==========================================================================
// VIKASH GAURAV — ADVOCATE
// 100% Client-Side Dynamic Script (No backend or database required)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll-triggered Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Interactive Subtle 3D Perspective Tilt on the Photo Panel
    const visual = document.getElementById('visual');
    const panel = document.querySelector('.photo-panel');

    if (visual && panel && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        visual.addEventListener('pointermove', (e) => {
            const rect = visual.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            panel.style.transform = `perspective(1000px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translateY(-2px)`;
        });

        visual.addEventListener('pointerleave', () => {
            panel.style.transform = '';
        });
    }

    // 3. Dynamic Category Filtering for Courts of Practice
    const filterButtons = document.querySelectorAll('.court-filter-btn');
    const courtCards = document.querySelectorAll('.court-card');

    if (filterButtons.length && courtCards.length) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetFilter = btn.dataset.filter;

                // Update active state on buttons
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter cards with smooth opacity transition
                courtCards.forEach(card => {
                    const categories = (card.dataset.category || '').split(' ');
                    const matches = targetFilter === 'all' || categories.includes(targetFilter);

                    if (matches) {
                        card.classList.remove('hidden');
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(8px)';
                        setTimeout(() => {
                            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 20);
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }

    // 4. Active Navigation Indicator on Scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav nav a');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.pageYOffset + 120;

        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }, { passive: true });
});
