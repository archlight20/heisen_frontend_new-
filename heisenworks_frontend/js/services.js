/**
 * HEISENWORKS — SERVICES PAGE CONTROLLER
 * Scroll-spy, progress rails, active sidebar synchronization, and video observer.
 */
(function () {
  'use strict';

  var SERVICES = [
    {
      id: 'svc-01',
      num: '01 / 06',
      name: 'Web Design & Dev',
      iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>'
    },
    {
      id: 'svc-02',
      num: '02 / 06',
      name: 'Site Care & Hosting',
      iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>'
    },
    {
      id: 'svc-03',
      num: '03 / 06',
      name: 'UI/UX Design Systems',
      iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>'
    },
    {
      id: 'svc-04',
      num: '04 / 06',
      name: 'Branding & Identity',
      iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>'
    },
    {
      id: 'svc-05',
      num: '05 / 06',
      name: 'Video & Content',
      iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>'
    },
    {
      id: 'svc-06',
      num: '06 / 06',
      name: 'Motion & 3D Web',
      iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>'
    }
  ];

  function initServices() {
    var cards = SERVICES.map(function (s) {
      return document.getElementById(s.id);
    });

    var container = document.querySelector('.svc-cards');
    var railBar = document.querySelector('.svc-rail-bar');
    var mobileProgressBar = document.querySelector('.svc-mobile-progress-bar');
    var railDots = document.querySelectorAll('.svc-rail-dot');
    var navLinks = document.querySelectorAll('.svc-nav-link');

    var sidebarCounter = document.querySelector('.svc-sidebar-counter');
    var sidebarTitle = document.querySelector('.svc-sidebar-title');
    var sidebarIcon = document.querySelector('.svc-icon-box');

    var mobileCounter = document.querySelector('.svc-mobile-counter');
    var mobileTitle = document.querySelector('.svc-mobile-title');

    var currentActiveIndex = -1;

    // Smooth scroll to card
    function scrollToCard(index) {
      if (!cards[index]) return;
      var card = cards[index];
      var offset = window.innerWidth >= 1024 ? 124 : 110;
      var top = card.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top: top,
        behavior: 'smooth'
      });
    }

    // Attach click events to nav links
    navLinks.forEach(function (link, idx) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        scrollToCard(idx);
      });
    });

    // Attach click events to rail dots
    railDots.forEach(function (dot, idx) {
      dot.addEventListener('click', function (e) {
        e.preventDefault();
        scrollToCard(idx);
      });
    });

    // Update active service index in UI
    function setActiveIndex(index) {
      if (index === currentActiveIndex || index < 0 || index >= SERVICES.length) return;
      currentActiveIndex = index;
      var data = SERVICES[index];

      // Update sidebar
      if (sidebarCounter) sidebarCounter.textContent = data.num;
      if (sidebarTitle) sidebarTitle.textContent = data.name;
      if (sidebarIcon) sidebarIcon.innerHTML = data.iconSvg;

      // Update rail dots
      railDots.forEach(function (dot, i) {
        dot.classList.toggle('is-passed', i < index);
        dot.classList.toggle('is-active', i === index);
      });

      // Update nav links
      navLinks.forEach(function (link, i) {
        link.classList.toggle('is-active', i === index);
      });

      // Update mobile sticky bar
      if (mobileCounter) mobileCounter.textContent = data.num;
      if (mobileTitle) mobileTitle.textContent = data.name;

      // Update card focus state
      cards.forEach(function (card, i) {
        if (!card) return;
        card.classList.toggle('is-active', i === index);
      });
    }

    // Scroll listener: sync progress rail & calculate active card
    function onScroll() {
      if (!container) return;

      var containerRect = container.getBoundingClientRect();
      var containerTop = containerRect.top + window.scrollY;
      var containerHeight = containerRect.height;
      var scrollPos = window.scrollY + window.innerHeight * 0.38;

      // Continuous rail fill progress
      var rawProgress = (scrollPos - containerTop) / (containerHeight - window.innerHeight * 0.2);
      var progress = Math.max(0, Math.min(1, rawProgress));

      if (railBar) {
        railBar.style.transform = 'scaleY(' + progress + ')';
      }
      if (mobileProgressBar) {
        mobileProgressBar.style.transform = 'scaleX(' + progress + ')';
      }

      // Determine active card based on viewport focal line
      var focalLine = window.innerHeight * 0.42;
      var bestIndex = 0;
      var minDistance = Infinity;

      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        if (!card) continue;
        var rect = card.getBoundingClientRect();
        // Distance from card center or top to focal line
        var cardCenter = rect.top + rect.height * 0.35;
        var distance = Math.abs(cardCenter - focalLine);

        // If focal line is inside the card, that card wins
        if (rect.top <= focalLine && rect.bottom >= focalLine) {
          bestIndex = i;
          break;
        }

        if (distance < minDistance) {
          minDistance = distance;
          bestIndex = i;
        }
      }

      setActiveIndex(bestIndex);
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          onScroll();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    // Initial check
    onScroll();

    // --------------------------------------------------------------------------
    // IntersectionObserver for video cards (Card 01 & Card 06)
    // --------------------------------------------------------------------------
    var previewVideos = document.querySelectorAll('video.svc-preview-video');
    if ('IntersectionObserver' in window && previewVideos.length > 0) {
      var videoObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch(function () {});
          } else {
            video.pause();
          }
        });
      }, { threshold: 0.15 });

      previewVideos.forEach(function (v) {
        videoObserver.observe(v);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initServices);
  } else {
    initServices();
  }
})();
