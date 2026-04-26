'use strict';

/* ── Header shadow on scroll ──────────────────────────── */
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let ticking = false;

  function updateHeader() {
    if (window.scrollY > 8) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });
})();

/* ── Smooth scroll for anchor links ──────────────────── */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = link.getAttribute('href').slice(1);
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();

      const headerH = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--header-h'),
        10
      ) || 60;

      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 8;

      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();

/* ── Intersection observer: fade-in on scroll ─────────── */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const style = document.createElement('style');
  style.textContent = [
    '.reveal { opacity: 0; transform: translateY(18px); transition: opacity 0.45s ease, transform 0.45s ease; }',
    '.reveal.visible { opacity: 1; transform: none; }',
  ].join('\n');
  document.head.appendChild(style);

  const targets = document.querySelectorAll(
    '.card, .step, .data-item, .section-title, .section-sub, .hero h1, .hero-desc, .btn-primary'
  );

  targets.forEach(function (el) { el.classList.add('reveal'); });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(function (el) { observer.observe(el); });
})();
