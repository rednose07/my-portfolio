// Lightweight reveal animations and reading progress; no external libraries required.
    (() => {
      const progress = document.getElementById('scrollProgress');
      const updateProgress = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        progress.style.width = `${amount}%`;
      };
      updateProgress();
      window.addEventListener('scroll', updateProgress, { passive: true });

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reducedMotion && 'IntersectionObserver' in window) {
        const targets = document.querySelectorAll('.section, .card, .panel, .contact-item');
        targets.forEach((item) => item.classList.add(item.classList.contains('section') ? 'reveal-ready' : 'reveal-item'));
        const observer = new IntersectionObserver((entries, currentObserver) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              currentObserver.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        targets.forEach((item) => observer.observe(item));
      }
    })();
