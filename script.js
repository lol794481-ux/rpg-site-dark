gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────
// FLOATING PARTICLES — tech atmosphere
// ─────────────────────────────────────────
const particlesContainer = document.getElementById('particles');
const PARTICLE_COUNT = 40;

for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = Math.random() * 100 + '%';
    p.style.width = (Math.random() * 2 + 1) + 'px';
    p.style.height = p.style.width;
    if (Math.random() > 0.7) {
        p.style.background = '#c6a87c';
        p.style.boxShadow = '0 0 4px #c6a87c';
    }
    particlesContainer.appendChild(p);

    // Animate each particle
    gsap.to(p, {
        opacity: Math.random() * 0.5 + 0.1,
        duration: Math.random() * 2 + 1,
        delay: Math.random() * 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    gsap.to(p, {
        y: (Math.random() - 0.5) * 200,
        x: (Math.random() - 0.5) * 100,
        duration: Math.random() * 20 + 15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
}

// ─────────────────────────────────────────
// HERO ENTRANCE
// ─────────────────────────────────────────
window.addEventListener('load', () => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    gsap.set(['.ht-1', '.ht-2', '.ht-3'], { yPercent: 120, opacity: 0 });
    gsap.set('.nav', { y: -40, opacity: 0 });
    gsap.set('.hero-label', { x: -40, opacity: 0 });
    gsap.set('.hero-bottom', { y: 30, opacity: 0 });
    gsap.set('.palm-left', { x: -100, opacity: 0 });
    gsap.set('.palm-right', { x: 100, opacity: 0 });

    tl
        .to('.ht-1', { yPercent: 0, opacity: 1, duration: 1.4 }, 0.2)
        .to('.ht-2', { yPercent: 0, opacity: 1, duration: 1.6 }, 0.4)
        .to('.ht-3', { yPercent: 0, opacity: 1, duration: 1.4 }, 0.7)
        .to('.hero-label', { x: 0, opacity: 1, duration: 1 }, 0.5)
        .to('.nav', { y: 0, opacity: 1, duration: 1 }, 0.6)
        .to('.hero-bottom', { y: 0, opacity: 1, duration: 1 }, 1.0)
        .to('.palm-left', { x: 0, opacity: 1, duration: 2 }, 0.3)
        .to('.palm-right', { x: 0, opacity: 1, duration: 2 }, 0.5);
});

// ─────────────────────────────────────────
// SERVICES SCROLL ANIMATIONS
// ─────────────────────────────────────────
gsap.from('.services .section-label', {
    scrollTrigger: { trigger: '.services', start: 'top 80%' },
    x: -40, opacity: 0, duration: 1, ease: 'power3.out'
});

gsap.from('.services-heading', {
    scrollTrigger: { trigger: '.services-heading', start: 'top 85%' },
    y: 50, opacity: 0, duration: 1.2, ease: 'power3.out'
});

gsap.from('.s-card', {
    scrollTrigger: { trigger: '.services-grid', start: 'top 80%' },
    y: 60, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out'
});

// ─────────────────────────────────────────
// MANIFESTO SCROLL ANIMATIONS
// ─────────────────────────────────────────
gsap.from('.manifesto .section-label', {
    scrollTrigger: { trigger: '.manifesto', start: 'top 80%' },
    x: -40, opacity: 0, duration: 1, ease: 'power3.out'
});

gsap.from('.manifesto-quote', {
    scrollTrigger: { trigger: '.manifesto-quote', start: 'top 80%' },
    y: 60, opacity: 0, duration: 1.4, ease: 'power3.out'
});

gsap.from('.manifesto-sub', {
    scrollTrigger: { trigger: '.manifesto-sub', start: 'top 90%' },
    y: 30, opacity: 0, duration: 1, ease: 'power3.out'
});

// ─────────────────────────────────────────
// STAT COUNTER ANIMATION
// ─────────────────────────────────────────
const statNums = document.querySelectorAll('.stat-num');

statNums.forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    if (isNaN(target)) return;

    ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
            gsap.to({ val: 0 }, {
                val: target,
                duration: 2,
                ease: 'power2.out',
                onUpdate: function () {
                    el.textContent = Math.floor(this.targets()[0].val);
                }
            });
        }
    });
});

gsap.from('.stat', {
    scrollTrigger: { trigger: '.manifesto-stats', start: 'top 85%' },
    y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out'
});

// ─────────────────────────────────────────
// PALM PARALLAX ON SCROLL
// ─────────────────────────────────────────
gsap.to('.palm-left', {
    y: -150, ease: 'none',
    scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 1 }
});

gsap.to('.palm-right', {
    y: -200, ease: 'none',
    scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 1 }
});
