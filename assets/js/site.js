(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intro = document.getElementById('fr-intro');
  const mainContent = document.querySelector('main');
  const backgroundRegions = [
    document.querySelector('header'),
    document.querySelector('.availability-banner'),
    document.querySelector('.fr-ticker'),
    mainContent
  ].filter(Boolean);

  // The intro is a one-shot sequence: it runs once per tab session, then is removed.
  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem('fr-logo-intro-seen') === '1'; } catch (_) {}

  if (intro && !reduced && !alreadySeen) {
    let introOpen = true;
    document.body.classList.add('js-intro');
    backgroundRegions.forEach(region => region.setAttribute('inert', ''));
    try { sessionStorage.setItem('fr-logo-intro-seen', '1'); } catch (_) {}

    const closeIntro = () => {
      if (!introOpen) return;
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

    // Skip control uses the same one-shot close path as the timed finish.
    const skipButton = document.getElementById('fr-intro-skip');
    if (skipButton) skipButton.addEventListener('click', closeIntro, { once: true });

    // One finite entrance sequence. It closes once; no interval, recursive timer, or replay loop.
    window.setTimeout(closeIntro, 3600);
  } else if (intro) {
    intro.remove();
  }


  // Accessible single-button mobile navigation.
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const primaryNavigation = document.getElementById('primary-navigation');
  if (menuToggle && primaryNavigation) {
    const setMenuOpen = (open) => {
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      primaryNavigation.classList.toggle('is-open', open);
    };
    menuToggle.addEventListener('click', () => {
      setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    primaryNavigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenuOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
    window.matchMedia('(min-width: 801px)').addEventListener('change', () => setMenuOpen(false));
  }

  const revealItems = document.querySelectorAll('.section-head,.stats,.driver-portfolio,.story-grid,.digital-feature,.race-hq,.cards,.results,.results-ledger,.program-tracker,.calendar-feature,.announcement-card,.partner-spotlight,.support-dashboard,.application-block,.partner-showcase,.sponsors,.partner-footer,.contact-panel,.media-kit');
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

  // Keep the primary navigation in sync with the section currently in view.
  const navLinks = [...document.querySelectorAll('.navlinks a[href^="#"]')];
  const navSections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && navSections.length) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-28% 0px -62% 0px', threshold: 0 });
    navSections.forEach(section => navObserver.observe(section));
  }

  const progress = document.getElementById('fr-progress');
  let ticking = false;
  let maxScroll = 0;

  // Read document geometry only when layout may change, never in the scroll frame.
  const refreshScrollRange = () => {
    maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    updateProgress();
  };

  const updateProgress = () => {
    if (!progress) return;
    const amount = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    progress.style.transform = 'scaleX(' + amount + ')';
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    }
  }, { passive: true });

  window.addEventListener('resize', refreshScrollRange, { passive: true });
  window.addEventListener('load', refreshScrollRange, { once: true });
  refreshScrollRange();
})();
