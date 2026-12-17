/* ==========================================================================
   MAIN ENTRY POINT — Orchestrates entrance experience and page reveal
   ========================================================================== */

import { EntranceExperience } from './components/Entrance';
import { ScrollProgress } from './components/ScrollProgress';
import { pageHTML } from './components/Page';

/* ------------------------------------------------------------
   DOM READY — Initialize entrance, then reveal page
   ------------------------------------------------------------ */

document.addEventListener('DOMContentLoaded', () => {
  // Inject page content into the main container
  const mainContainer = document.getElementById('main-content');
  if (mainContainer) {
    mainContainer.innerHTML = pageHTML;
  }

  // Initialize entrance experience
  const entranceContainer = document.getElementById('entrance-overlay');
  if (entranceContainer) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const entrance = new EntranceExperience(entranceContainer, {
      onComplete: () => {
        // Reveal page content with a smooth transition
        revealPage();
      },
      reducedMotion: prefersReducedMotion
    });
  }

  // Initialize scroll progress indicator
  new ScrollProgress();
});

/* ------------------------------------------------------------
   PAGE REVEAL ANIMATION
   ------------------------------------------------------------ */

function revealPage() {
  const entranceOverlay = document.getElementById('entrance-overlay');
  const mainContent = document.getElementById('main-content');
  const siteHeader = document.getElementById('site-header');

  if (!entranceOverlay || !mainContent) return;

  // Enable scrolling on body
  document.body.style.overflow = '';

  // Animate entrance overlay out
  entranceOverlay.style.transition = 'opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), visibility 0.8s';
  entranceOverlay.style.opacity = '0';
  entranceOverlay.style.pointerEvents = 'none';

  // Reveal main content
  mainContent.hidden = false;
  mainContent.classList.add('is-revealed');
  mainContent.style.opacity = '1';
  mainContent.style.transform = 'translateY(0)';

  // Show header
  if (siteHeader) {
    siteHeader.style.opacity = '1';
    siteHeader.style.transform = 'translateY(0)';
  }

  // Clean up entrance overlay after transition
  setTimeout(() => {
    if (entranceOverlay.parentNode) {
      entranceOverlay.remove();
    }
  }, 800);

  // Initialize post-reveal interactions
  initPageInteractions();
}

/* ------------------------------------------------------------
   POST-REVEAL INTERACTIONS
   ------------------------------------------------------------ */

function initPageInteractions() {
  // Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle') as HTMLButtonElement | null;
  const mainNav = document.getElementById('main-nav') as HTMLElement | null;

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.classList.toggle('is-active', isOpen);
    });

    // Close menu on link click
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.classList.remove('is-active');
      });
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e: Event) => {
      const me = e as MouseEvent;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        me.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // IntersectionObserver for section animations
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        sectionObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.section-wrap, .project, .capability-card, .ai-practice-card, .impact-card, .venture-card').forEach((el) => {
    sectionObserver.observe(el);
  });

  // Parallax effect for hero orbits
  const orbits = document.querySelectorAll('.hero-orbit');
  if (orbits.length > 0) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          orbits.forEach((orbit, index) => {
            const speed = (index + 1) * 0.15;
            (orbit as HTMLElement).style.transform = `translate(-50%, -50%) rotate(${scrollY * speed}deg)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    });
  }
}