import { useEffect, useRef } from 'react';

export function useScrollReveal() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Check if anime is available
    if (typeof window === 'undefined' || !(window as any).anime) {
      // Fallback: use CSS transitions
      const revealElements = containerRef.current.querySelectorAll('.reveal');
      const observerFallback = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.15 });

      revealElements.forEach((el) => observerFallback.observe(el));
      return () => observerFallback.disconnect();
    }

    // anime.js implementation
    const anime = (window as any).anime;
    const revealElements = containerRef.current.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
          entry.target.classList.add('animated');
          
          anime({
            targets: entry.target,
            opacity: [0, 1],
            translateY: [28, 0],
            duration: 600,
            easing: 'easeOutQuad',
            delay: index * 100,
          });
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return containerRef;
}
