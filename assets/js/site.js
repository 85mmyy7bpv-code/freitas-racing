(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intro = document.getElementById('fr-intro');
  const skip = document.getElementById('fr-intro-skip');
  const mainContent = document.querySelector('main');
  const backgroundRegions = [
    document.querySelector('header'),
    document.querySelector('.availability-banner'),
    document.querySelector('.fr-ticker'),
    mainContent
  ].filter(Boolean);
  let introOpen = false;
  const closeIntro = () => {
    if (!intro || !introOpen) return;
    introOpen = false;
    intro.classList.add('is-done');
    backgroundRegions.forEach(region => region.removeAttribute('inert'));
    window.setTimeout(() => {
      intro.remove();
      if (mainContent) {
        mainContent.setAttribute('tabindex', '-1');
        mainContent.focus({ preventScroll: true });
        mainContent.addEventListener('blur', () => mainContent.removeAttribute('tabindex'), { once: true });
      }
    }, 800);
  };
  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem('fr-logo-intro-seen') === '1'; } catch (_) {}
  if (intro && !reduced && !alreadySeen) {
    introOpen = true;
    document.body.classList.add('js-intro');
    backgroundRegions.forEach(region => region.setAttribute('inert', ''));
    if (skip) skip.focus({ preventScroll: true });
    try { sessionStorage.setItem('fr-logo-intro-seen', '1'); } catch (_) {}
    window.setTimeout(closeIntro, 2850);
    if (skip) skip.addEventListener('click', closeIntro);
    document.addEventListener('keydown', event => {
      if (!introOpen) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeIntro();
      } else if (event.key === 'Tab') {
        event.preventDefault();
        if (skip) skip.focus({ preventScroll: true });
      }
    });
  } else if (intro) {
    intro.remove();
  }

  const revealItems = document.querySelectorAll('.section-head,.stats,.driver-portfolio,.story-grid,.digital-feature,.cards,.results,.results-ledger,.program-tracker,.announcement-card,.partner-spotlight,.support-dashboard,.application-block,.partner-showcase,.sponsors,.partner-footer,.contact-panel,.media-kit');
  revealItems.forEach((item, index) => {
    item.setAttribute('data-reveal', index % 4 === 1 ? 'left' : index % 4 === 3 ? 'right' : 'up');
    if (item.matches('.section-head,.partner-showcase,.contact-panel')) item.setAttribute('data-reveal','up');
  });
  if ('IntersectionObserver' in window && !reduced) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const progress = document.getElementById('fr-progress');
  let ticking = false;
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const amount = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = amount.toFixed(2) + '%';
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  updateProgress();
})();
