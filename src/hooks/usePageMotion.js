import { useEffect } from 'react';

// Observe once; avoid scroll handlers and respect the OS motion preference.
export default function usePageMotion() {
  useEffect(() => {
    const root = document.querySelector('.cal-page');
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const targets = root.querySelectorAll('.section h2, .feature-grid article, .app-grid > div, .logos img, .story-visual, .customer, .faq-row');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('motion-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    targets.forEach((el, index) => {
      el.classList.add('motion-reveal');
      el.style.setProperty('--motion-delay', `${index % 3 * 65}ms`);
      observer.observe(el);
    });
    const applyPreference = () => root.classList.toggle('motion-enabled', !media.matches);
    applyPreference();
    media.addEventListener('change', applyPreference);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', applyPreference);
      root.classList.remove('motion-enabled');
    };
  }, []);
}
