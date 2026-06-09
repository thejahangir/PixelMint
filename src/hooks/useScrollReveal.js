import { useEffect } from 'react';

/**
 * Custom React Hook to observe elements with the `.reveal` class
 * and add `.reveal-visible` when they enter the viewport.
 */
export function useScrollReveal(dependency = null) {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    revealElements.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [dependency]); // Re-run if dependency changes (e.g. dynamic tabs loaded)
}
