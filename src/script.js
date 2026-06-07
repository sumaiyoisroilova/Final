(function () {
  'use strict';

  const toggle = document.getElementById('menuToggle');
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.navbar__link');

  if (toggle && navbar) {
    const toggleMenu = (open) => {
      const shouldOpen = open !== undefined ? open : !navbar.classList.contains('navbar--menu-open');
      navbar.classList.toggle('navbar--menu-open', shouldOpen);
      toggle.classList.toggle('navbar__toggle--open', shouldOpen);
      toggle.setAttribute('aria-expanded', String(shouldOpen));
      document.body.style.overflow = shouldOpen ? 'hidden' : '';
    };

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => toggleMenu(false));
    });

    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && navbar.classList.contains('navbar--menu-open')) {
        toggleMenu(false);
      }
    });
  }

  const header = document.querySelector('.navbar');
  if (header) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        header.classList.toggle('navbar--scrolled', !entry.isIntersecting);
      },
      { rootMargin: '-20px 0px 0px 0px' }
    );

    const sentinel = document.createElement('div');
    sentinel.style.cssText = 'position:absolute;top:0;left:0;height:1px;width:100%;pointer-events:none;z-index:-1;';
    document.body.prepend(sentinel);
    observer.observe(sentinel);
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerOffset = header ? header.offsetHeight : 0;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  const openVideoBtn = document.getElementById('openVideoBtn');
  const videoModal = document.getElementById('videoModal');
  const closeVideoBtn = document.getElementById('closeVideoBtn');
  const modalVideoPlayer = document.getElementById('modalVideoPlayer');
  const modalOverlay = videoModal ? videoModal.querySelector('.video-modal__overlay') : null;

  if (openVideoBtn && videoModal && modalVideoPlayer) {
    const videoId = openVideoBtn.getAttribute('data-video-id');

    const openModal = () => {
      videoModal.classList.add('video-modal--active');
      videoModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      modalVideoPlayer.innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    };

    const closeModal = () => {
      videoModal.classList.remove('video-modal--active');
      videoModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      modalVideoPlayer.innerHTML = '';
    };

    openVideoBtn.addEventListener('click', openModal);
    if (closeVideoBtn) closeVideoBtn.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && videoModal.classList.contains('video-modal--active')) {
        closeModal();
      }
    });
  }

  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      setTimeout(() => {
        submitBtn.textContent = 'Thank you!';
        form.reset();
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }, 3000);
      }, 1200);
    });
  }
})();