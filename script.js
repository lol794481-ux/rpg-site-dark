gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────
// GLASS LAYER — blur increases as you scroll past hero
// ─────────────────────────────────────────
const glassLayer = document.querySelector('.glass-layer');

ScrollTrigger.create({
    trigger: '.services',
    start: 'top bottom',
    end: 'top top',
    scrub: true,
    onUpdate: (self) => {
        const blur = self.progress * 12; // subtle blur, max 12px
        const opacity = 0.05 + self.progress * 0.25; // 0.05 → 0.30
        glassLayer.style.backdropFilter = `blur(${blur}px)`;
        glassLayer.style.webkitBackdropFilter = `blur(${blur}px)`;
        glassLayer.style.background = `rgba(250, 248, 244, ${opacity})`;
    }
});

// ─────────────────────────────────────────
// PARALLAX — Miami BG moves on scroll
// ─────────────────────────────────────────
const bgImg = document.querySelector('.miami-bg-img');

gsap.to(bgImg, {
    yPercent: -15,
    ease: 'none',
    scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8
    }
});

// Mouse parallax on hero
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 15;
    const y = (e.clientY / window.innerHeight - 0.5) * 15;
    gsap.to(bgImg, {
        x: -x,
        y: -y,
        duration: 1.2,
        ease: 'power2.out',
        overwrite: 'auto'
    });
});

// ─────────────────────────────────────────
// HERO ENTRANCE ANIMATION
// ─────────────────────────────────────────
window.addEventListener('load', () => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    gsap.set(['.ht-1', '.ht-2', '.ht-3'], { yPercent: 110, opacity: 0 });
    gsap.set('.nav', { y: -30, opacity: 0 });
    gsap.set('.hero-tag', { y: 20, opacity: 0 });
    gsap.set('.hero-sub', { y: 20, opacity: 0 });
    gsap.set('.hero-scroll', { opacity: 0 });

    // Scale in the background
    gsap.fromTo(bgImg, { scale: 1.2 }, { scale: 1, duration: 3, ease: 'power2.out' });

    tl
        // Title lines stagger in
        .to('.ht-1', { yPercent: 0, opacity: 1, duration: 1.4 }, 0.3)
        .to('.ht-2', { yPercent: 0, opacity: 1, duration: 1.4 }, 0.5)
        .to('.ht-3', { yPercent: 0, opacity: 1, duration: 1.4 }, 0.7)
        // Tag line
        .to('.hero-tag', { y: 0, opacity: 1, duration: 1 }, 0.9)
        // Sub line with location
        .to('.hero-sub', { y: 0, opacity: 1, duration: 1 }, 1.1)
        // Nav
        .to('.nav', { y: 0, opacity: 1, duration: 1 }, 0.6)
        // Scroll
        .to('.hero-scroll', { opacity: 1, duration: 1 }, 1.8);
});

// ─────────────────────────────────────────
// SERVICES SECTION — scroll reveals
// ─────────────────────────────────────────
gsap.from('.services-header', {
    scrollTrigger: {
        trigger: '.services',
        start: 'top 75%',
    },
    y: 50,
    opacity: 0,
    duration: 1.2,
    ease: 'power3.out'
});

gsap.from('.s-card', {
    scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 80%',
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power3.out'
});
