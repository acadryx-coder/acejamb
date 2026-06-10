// ============================================================
// AceJamb – Premium Marketing Website
// Interactive & Animation JavaScript
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ────────────────────────────────────────────────
  // 1. MOBILE MENU TOGGLE
  // ────────────────────────────────────────────────

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // ────────────────────────────────────────────────
  // 2. NAVBAR SCROLL EFFECT
  // ────────────────────────────────────────────────

  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ────────────────────────────────────────────────
  // 3. SMOOTH SCROLL FOR ANCHOR LINKS
  // ────────────────────────────────────────────────

  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const offsetTop = targetElement.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // ────────────────────────────────────────────────
  // 4. ANIMATED NUMBER COUNTERS (Hero Stats)
  // ────────────────────────────────────────────────

  const statNumbers = document.querySelectorAll('.stat-number');

  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'), 10);
    const duration = 2000;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(eased * target);

      element.textContent = currentValue.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(updateCounter);
  }

  // Intersection Observer for stat counters
  const statObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        const numberEl = entry.target;
        animateCounter(numberEl);
        statObserver.unobserve(numberEl);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(function(number) {
    statObserver.observe(number);
  });

  // ────────────────────────────────────────────────
  // 5. SCROLL REVEAL ANIMATIONS (Intersection Observer)
  // ────────────────────────────────────────────────

  // Elements with .feature-card, .step, .testimonial-card already have
  // inline animation-delay via data-delay. We just need to trigger them.

  const animatedElements = document.querySelectorAll(
    '.feature-card, .step, .testimonial-card'
  );

  const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        // The element already has the animation class;
        // we just need to make sure it's visible.
        // We can re-trigger by toggling a class.
        const el = entry.target;
        el.style.animationPlayState = 'running';
        revealObserver.unobserve(el);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach(function(el) {
    // If the element is already visible, we don't need to observe it.
    // But we'll observe anyway to handle lazy loading.
    el.style.animationPlayState = 'paused';
    revealObserver.observe(el);
  });

  // ────────────────────────────────────────────────
  // 6. PARALLAX GLOW EFFECT ON HERO (Mouse Follow)
  // ────────────────────────────────────────────────

  const hero = document.getElementById('hero');
  const heroGlow = hero?.querySelector('.hero-glow');

  if (hero && heroGlow) {
    hero.addEventListener('mousemove', function(e) {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      heroGlow.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
    });

    hero.addEventListener('mouseleave', function() {
      heroGlow.style.transform = 'translate(0, 0)';
      heroGlow.style.transition = 'transform 0.6s ease';
    });

    hero.addEventListener('mouseenter', function() {
      heroGlow.style.transition = 'transform 0.1s ease';
    });
  }

  // ────────────────────────────────────────────────
  // 7. TYPING ANIMATION FOR HERO SUBTITLE (optional)
  // ────────────────────────────────────────────────

  // We'll add a subtle typing effect to the hero badge
  const heroBadge = document.querySelector('.hero-badge');
  if (heroBadge) {
    const originalText = heroBadge.textContent.trim();
    // We already have the badge with emoji, so we'll keep it as is.
    // No typing needed, but we can add a shimmer effect.
  }

  // ────────────────────────────────────────────────
  // 8. PRICING CARD HOVER GLOW
  // ────────────────────────────────────────────────

  const pricingCard = document.querySelector('.pricing-card');
  if (pricingCard) {
    pricingCard.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      this.style.setProperty('--x', x);
      this.style.setProperty('--y', y);
    });
  }

  // ────────────────────────────────────────────────
  // 9. DARK / LIGHT THEME TOGGLE (optional – hidden)
  // ────────────────────────────────────────────────

  // The marketing site uses the system preference or the default dark theme.
  // No toggle needed, but we could add one if desired.

  // ────────────────────────────────────────────────
  // 10. CONSOLE WELCOME
  // ────────────────────────────────────────────────

  console.log('%c🚀 AceJamb – Crush JAMB with AI', 'font-size: 24px; font-weight: 700; color: #4A6CF7;');
  console.log('%cVisit acejamb.com to start learning for free!', 'font-size: 14px; color: #6B8AFF;');

  // ────────────────────────────────────────────────
  // 11. PERFORMANCE: Reduce motion for users who prefer it
  // ────────────────────────────────────────────────

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (prefersReducedMotion.matches) {
    // Disable all animations
    document.querySelectorAll(
      '.feature-card, .step, .testimonial-card, .hero-stats .stat-number'
    ).forEach(function(el) {
      el.style.animation = 'none';
      el.style.transition = 'none';
    });

    // Disable the counter animation
    statNumbers.forEach(function(number) {
      const target = parseInt(number.getAttribute('data-count'), 10);
      number.textContent = target.toLocaleString();
    });
  }

  // ────────────────────────────────────────────────
  // 12. ADD A SCROLL PROGRESS INDICATOR (subtle)
  // ────────────────────────────────────────────────

  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: var(--primary-gradient);
    z-index: 1001;
    width: 0%;
    transition: width 0.1s ease;
    border-radius: 0 2px 2px 0;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', function() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
  });

  // ────────────────────────────────────────────────
  // 13. FIX: Ensure all animations start properly
  // ────────────────────────────────────────────────

  // Some browsers might need a reflow trigger
  setTimeout(function() {
    document.querySelectorAll('.feature-card, .step, .testimonial-card').forEach(function(el) {
      // Force a reflow if the animation is still paused
      if (el.style.animationPlayState === 'paused') {
        el.style.animationPlayState = 'running';
      }
    });
  }, 100);

  // ────────────────────────────────────────────────
  // 14. NAVBAR CLASS FOR SCROLLED STATE (CSS)
  // ────────────────────────────────────────────────

  // Add a style for .navbar.scrolled
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    .navbar.scrolled {
      background: rgba(11, 15, 25, 0.95);
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
    }

    .pricing-card {
      --x: 0.5;
      --y: 0.5;
    }

    .pricing-card::before {
      content: '';
      position: absolute;
      inset: -2px;
      border-radius: 34px;
      background: radial-gradient(400px circle at calc(var(--x) * 100%) calc(var(--y) * 100%), rgba(74, 108, 247, 0.15), transparent 70%);
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
      z-index: -1;
    }

    .pricing-card:hover::before {
      opacity: 1;
    }

    .pricing-card {
      position: relative;
      overflow: hidden;
    }
  `;
  document.head.appendChild(styleSheet);

  // ────────────────────────────────────────────────
  // 15. FINAL: Force all stat numbers to animate on load
  // ────────────────────────────────────────────────

  // If stats are already visible on load, animate them immediately
  statNumbers.forEach(function(number) {
    const rect = number.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

    if (isVisible) {
      animateCounter(number);
      statObserver.unobserve(number);
    }
  });

}); // end DOMContentLoaded
