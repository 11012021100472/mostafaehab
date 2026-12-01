(function () {
  'use strict';

  /* Footer Year */
  function initFooterYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* Hero Metric Counters */
  function initHeroCounters() {
    const counterEls = Array.from(document.querySelectorAll('.counter-number[data-target]'));
    if (!counterEls.length) return;

    const animateCounter = (el, index) => {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';
      const target = Number(el.dataset.target || 0);
      const duration = 900;
      const delay = index * 65;
      el.textContent = '0';
      const startAt = performance.now() + delay;

      const tick = (now) => {
        if (now < startAt) {
          requestAnimationFrame(tick);
          return;
        }
        const progress = Math.min((now - startAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = progress < 1
          ? Math.round(target * eased).toLocaleString('en-US')
          : target.toLocaleString('en-US');
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            animateCounter(el, counterEls.indexOf(el));
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.25 });

      counterEls.forEach((el) => observer.observe(el));
    } else {
      counterEls.forEach((el, index) => animateCounter(el, index));
    }
  }

  /* Scroll Reveal Animations */
  function initScrollReveals() {
    const selectors = '.section-head, .feature-case, .results-grid, .reviews-grid, .cert-grid, .contact-inner, .collabs-window, .skill-tags';
    const items = Array.from(document.querySelectorAll(selectors));
    document.querySelectorAll('.collab').forEach((card, index) => {
      card.style.setProperty('--i', String(index % 14));
    });

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    document.body.classList.add('motion-ready');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

    items.forEach((item) => revealObserver.observe(item));

    const heroCopy = document.querySelector('.hero-copy');
    if (heroCopy && typeof heroCopy.animate === 'function') {
      heroCopy.animate(
        [
          { opacity: 0, transform: 'translateY(18px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ],
        {
          duration: 700,
          easing: 'cubic-bezier(.2,.75,.25,1)',
          fill: 'both',
          delay: 100
        }
      );
    }
  }

  /* Sticky Auto-Hiding Header */
  function initStickyHeader() {
    const header = document.querySelector('.topbar');
    if (!header) return;

    header.style.position = 'sticky';
    header.style.top = '0';
    header.style.zIndex = '50';
    header.style.background = 'rgba(13,13,15,.92)';
    header.style.backdropFilter = 'blur(14px)';
    header.style.transition = 'transform .28s ease, background .28s ease';

    let lastY = window.scrollY;
    let ticking = false;

    const updateHeader = () => {
      const y = window.scrollY;
      if (y < 40 || y < lastY - 4) {
        header.style.transform = 'translateY(0)';
      } else if (y > lastY + 4) {
        header.style.transform = 'translateY(-110%)';
      }
      lastY = y;
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    }, { passive: true });
  }

  /* Creator Marquee + Confirmation Modal */
  function initCreatorsMarqueeAndModal() {
    const collabWindow = document.querySelector('.collabs-window');
    const collabs = document.querySelector('.collabs');
    let suppressClickUntil = 0;

    if (collabWindow && collabs && !collabs.dataset.marqueeReady) {
      const originals = Array.from(collabs.children);
      originals.forEach((el) => {
        const clone = el.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.querySelectorAll('a, button').forEach((node) => node.setAttribute('tabindex', '-1'));
        collabs.appendChild(clone);
      });
      collabs.dataset.marqueeReady = '1';

      let resumeTimer;
      let dragging = false;
      let moved = false;
      let startX = 0;
      let startScroll = 0;

      const pause = () => {
        collabWindow.classList.add('is-manual');
        clearTimeout(resumeTimer);
        resumeTimer = setTimeout(() => collabWindow.classList.remove('is-manual'), 2200);
      };

      ['wheel', 'touchstart'].forEach((ev) => {
        collabWindow.addEventListener(ev, pause, { passive: true });
      });

      collabWindow.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        dragging = true;
        moved = false;
        startX = e.clientX;
        startScroll = collabWindow.scrollLeft;
        collabWindow.classList.add('is-manual');
        if (typeof collabWindow.setPointerCapture === 'function') {
          try {
            collabWindow.setPointerCapture(e.pointerId);
          } catch (_) {
            // Ignore pointer capture errors on synthetic events.
          }
        }
        clearTimeout(resumeTimer);
      });

      collabWindow.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 6) moved = true;
        collabWindow.scrollLeft = startScroll - dx;
        pause();
      });

      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        if (moved) {
          suppressClickUntil = Date.now() + 200;
        }
        pause();
      };

      collabWindow.addEventListener('pointerup', endDrag);
      collabWindow.addEventListener('pointercancel', endDrag);
      collabWindow.addEventListener('lostpointercapture', endDrag);
    }

    const modal = document.getElementById('creator-link-modal');
    if (!modal || !collabs) return;

    const title = document.getElementById('creator-modal-title');
    const copy = document.getElementById('creator-modal-copy');
    const visit = document.getElementById('creator-modal-visit');
    const closeBtn = modal.querySelector('.creator-modal-close');
    const stayBtn = document.getElementById('creator-modal-stay');

    const closeModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    // Event delegation ensures cloned marquee cards also trigger the confirmation modal.
    collabs.addEventListener('click', (e) => {
      const card = e.target.closest('a.collab[data-creator-url]');
      if (!card) return;
      e.preventDefault();
      if (Date.now() < suppressClickUntil) return;

      const name = card.dataset.creatorName || 'this creator';
      const url = card.dataset.creatorUrl || card.href;
      if (title) title.textContent = 'Visit ' + name + '?';
      if (copy) copy.textContent = 'Would you like to open ' + name + '’s Facebook page or stay on the portfolio?';
      if (visit) visit.href = url;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (stayBtn) stayBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /* Featured Kids Books Case Gallery & Story Toggle */
  function initFeaturedBooksCase() {
    const slides = Array.from({ length: 10 }, (_, i) => `books-case-${String(i + 1).padStart(2, '0')}.jpg`);
    const image = document.getElementById('caseSlide');
    const number = document.getElementById('slideNumber');
    const gallery = document.querySelector('.case-gallery');

    if (image && number && gallery) {
      let current = 0;
      const show = (index) => {
        current = (index + slides.length) % slides.length;
        image.src = slides[current];
        number.textContent = String(current + 1).padStart(2, '0');
      };

      const prevBtn = gallery.querySelector('.prev');
      const nextBtn = gallery.querySelector('.next');
      if (prevBtn) prevBtn.addEventListener('click', () => show(current - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => show(current + 1));

      let startX = 0;
      gallery.addEventListener('touchstart', (e) => {
        startX = e.changedTouches[0].clientX;
      }, { passive: true });
      gallery.addEventListener('touchend', (e) => {
        const delta = e.changedTouches[0].clientX - startX;
        if (Math.abs(delta) > 40) {
          show(current + (delta < 0 ? 1 : -1));
        }
      }, { passive: true });
    }

    const toggle = document.getElementById('caseToggle');
    const full = document.getElementById('fullCase');
    if (toggle && full) {
      toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        full.hidden = expanded;
        toggle.textContent = expanded ? 'Read Full Case Study ↗' : 'Show Less ↑';
      });
    }
  }

  /* Certificates Slider & Lightbox */
  function initCertificates() {
    const slider = document.getElementById('certSlider');
    const cards = Array.from(document.querySelectorAll('.cert-card'));
    const prev = document.getElementById('certPrev');
    const next = document.getElementById('certNext');
    const count = document.getElementById('certCount');

    if (slider && cards.length && prev && next && count) {
      const updateSlider = () => {
        const maxScroll = Math.max(1, slider.scrollWidth - slider.clientWidth);
        const ratio = slider.scrollLeft / maxScroll;
        const active = Math.min(cards.length, Math.max(1, Math.round(ratio * (cards.length - 1)) + 1));
        count.textContent = `${String(active).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
        prev.disabled = slider.scrollLeft <= 3;
        next.disabled = slider.scrollLeft >= maxScroll - 3;
      };

      const step = () => {
        const card = cards[0];
        return card ? card.getBoundingClientRect().width + 14 : 250;
      };

      prev.addEventListener('click', () => slider.scrollBy({ left: -step(), behavior: 'smooth' }));
      next.addEventListener('click', () => slider.scrollBy({ left: step(), behavior: 'smooth' }));
      slider.addEventListener('scroll', updateSlider, { passive: true });
      window.addEventListener('resize', updateSlider);
      updateSlider();
    }

    document.querySelectorAll('.cert-card img').forEach((img) => {
      img.addEventListener('error', () => {
        img.alt = 'Certificate image missing — upload ' + img.getAttribute('src') + ' beside index.html';
        img.style.display = 'none';
        const wrap = img.closest('.cert-image-wrap');
        if (wrap && !wrap.querySelector('.cert-missing')) {
          const fallback = document.createElement('span');
          fallback.className = 'cert-missing';
          fallback.textContent = 'Certificate image missing';
          wrap.prepend(fallback);
        }
      });
    });

    const layer = document.getElementById('certLightbox');
    const preview = document.getElementById('certLightboxImage');
    const caption = document.getElementById('certLightboxCaption');
    if (!layer || !preview || !caption) return;

    const closeButton = layer.querySelector('.cert-lightbox-close');
    let lastFocused = null;

    const close = () => {
      layer.classList.remove('is-open');
      document.body.style.overflow = '';
      preview.src = '';
      if (lastFocused) lastFocused.focus();
    };

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        lastFocused = card;
        preview.src = card.dataset.certImage || '';
        preview.alt = `${card.dataset.certTitle || 'Certificate'} certificate`;
        const metaTitle = card.querySelector('.cert-meta strong');
        caption.textContent = (metaTitle && metaTitle.textContent) || card.dataset.certTitle || '';
        layer.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        if (closeButton) closeButton.focus();
      });
    });

    if (closeButton) closeButton.addEventListener('click', close);
    layer.addEventListener('click', (event) => {
      if (event.target === layer) close();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && layer.classList.contains('is-open')) {
        close();
      }
    });
  }

  /* Shared Lightbox for Case Study Screenshots & Creator Proofs */
  function initSharedProofLightbox() {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'معاينة الصورة بالحجم الكامل');
    lightbox.innerHTML = '<button class="close" type="button" aria-label="إغلاق">×</button><img src="" alt="Expanded performance screenshot">';
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.close');

    const openLightbox = (src, alt) => {
      if (!src) return;
      lightboxImg.src = src;
      lightboxImg.alt = alt || 'Expanded performance screenshot';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      if (!lightbox.classList.contains('open')) return;
      lightbox.classList.remove('open');
      lightboxImg.src = '';
      document.body.style.overflow = '';
    };

    document.querySelectorAll('#case-home-living-view .proof-image, #case-toys-view .proof-image').forEach((btn) => {
      btn.addEventListener('click', () => {
        const innerImg = btn.querySelector('img');
        const src = btn.dataset.full || (innerImg && innerImg.src) || '';
        const alt = (innerImg && innerImg.alt) || 'صورة نتائج الإعلانات بالحجم الكامل';
        openLightbox(src, alt);
      });
    });

    const creatorsView = document.getElementById('case-course-creators-view');
    if (creatorsView) {
      creatorsView.addEventListener('click', (e) => {
        const img = e.target.closest('.creator-proof-grid img');
        if (!img) return;
        openLightbox(img.currentSrc || img.getAttribute('src') || img.src, img.alt);
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  /* Creator Month-to-Month Carousels */
  function setupCreatorMonthCarousels() {
    const root = document.querySelector('#case-course-creators-view');
    if (!root || root.dataset.monthCarouselsReady === '1') return;
    root.dataset.monthCarouselsReady = '1';

    const parents = [root, ...root.querySelectorAll('.creator-extra-group')];
    parents.forEach((parent) => {
      const kids = Array.from(parent.children);
      let run = [];

      const build = () => {
        if (!run.length) return;
        const months = run.slice();
        run = [];

        const first = months[0];
        if (!first || first.parentNode !== parent) return;

        // Keep the all-creators monthly totals section static.
        const precedingTitle = first.previousElementSibling;
        const titleHeading = precedingTitle && precedingTitle.querySelector('h2');
        const isAllCreatorsTotals = (
          parent === root &&
          precedingTitle &&
          precedingTitle.classList.contains('creator-section-title') &&
          ((titleHeading && titleHeading.textContent) || '').includes('كل صُنّاع المحتوى')
        );
        if (isAllCreatorsTotals) return;

        // Single-month creators (e.g., Ahmed Abu Zaid, Hagar Raslan) render directly without empty carousel controls.
        if (months.length < 2) return;

        const carousel = document.createElement('section');
        carousel.className = 'creator-month-carousel';
        carousel.setAttribute('aria-label', 'التنقل بين النتائج الشهرية');

        // Insert carousel into parent BEFORE moving `months` into `track` to avoid HierarchyRequestError.
        parent.insertBefore(carousel, first);

        const track = document.createElement('div');
        track.className = 'creator-month-carousel-track';
        months.forEach((month, i) => {
          month.classList.toggle('is-active', i === 0);
          month.setAttribute('aria-hidden', i === 0 ? 'false' : 'true');
          track.appendChild(month);
        });

        const controls = document.createElement('div');
        controls.className = 'creator-month-carousel-controls';

        const nav = document.createElement('div');
        nav.className = 'creator-month-nav';

        const prev = document.createElement('button');
        prev.type = 'button';
        prev.className = 'creator-month-btn';
        prev.innerHTML = '<span aria-hidden="true">←</span> الشهر السابق';

        const next = document.createElement('button');
        next.type = 'button';
        next.className = 'creator-month-btn';
        next.innerHTML = 'الشهر التالي <span aria-hidden="true">→</span>';

        const progress = document.createElement('div');
        progress.className = 'creator-month-progress';

        const count = document.createElement('span');
        count.className = 'creator-month-count';
        count.setAttribute('aria-live', 'polite');

        const dots = document.createElement('div');
        dots.className = 'creator-month-dots';

        let current = 0;
        let show = null;

        const dotButtons = months.map((month, i) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'creator-month-dot' + (i === 0 ? ' is-active' : '');
          const monthHeading = month.querySelector('h3');
          const label = 'عرض ' + ((monthHeading && monthHeading.textContent.trim()) || ('الشهر ' + (i + 1)));
          btn.setAttribute('aria-label', label);
          btn.title = label;
          btn.addEventListener('click', () => show(i));
          dots.appendChild(btn);
          return btn;
        });

        show = (i) => {
          current = Math.max(0, Math.min(months.length - 1, i));
          months.forEach((m, j) => {
            m.classList.toggle('is-active', j === current);
            m.setAttribute('aria-hidden', j === current ? 'false' : 'true');
          });
          dotButtons.forEach((d, j) => {
            d.classList.toggle('is-active', j === current);
            d.setAttribute('aria-current', j === current ? 'step' : 'false');
          });
          const activeHeading = months[current].querySelector('h3');
          count.textContent = ((activeHeading && activeHeading.textContent.trim()) || '') + ' · ' + (current + 1) + ' / ' + months.length;
          prev.disabled = current === 0;
          next.disabled = current === months.length - 1;
        };

        prev.addEventListener('click', () => show(current - 1));
        next.addEventListener('click', () => show(current + 1));

        nav.append(prev, next);
        progress.append(count, dots);
        controls.append(progress, nav);
        carousel.append(track, controls);
        show(0);
      };

      kids.forEach((el) => {
        if (el.classList && el.classList.contains('creator-month')) {
          run.push(el);
        } else {
          build();
        }
      });
      build();
    });
  }

  /* WAHAG Case Slider & Counters */
  const wahagSlides = ['110009.jpg', '110010.jpg', '110011.jpg', '110012.jpg', '110013.jpg'];
  let wahagSlideIndex = 0;

  function renderWahagSlide() {
    const image = document.getElementById('wahag-slide-image');
    if (!image) return;
    image.src = wahagSlides[wahagSlideIndex];
    const currentEl = document.getElementById('wahag-slide-current');
    if (currentEl) currentEl.textContent = String(wahagSlideIndex + 1);
    const totalEl = document.getElementById('wahag-slide-total');
    if (totalEl) totalEl.textContent = String(wahagSlides.length);
    document.querySelectorAll('#wahag-slider-dots button').forEach((b, i) => {
      b.classList.toggle('active', i === wahagSlideIndex);
    });
  }

  function moveWahagSlide(step) {
    wahagSlideIndex = (wahagSlideIndex + step + wahagSlides.length) % wahagSlides.length;
    renderWahagSlide();
  }

  function animateWahagCounters() {
    document.querySelectorAll('#case-wahag-view .wahag-counter').forEach((el) => {
      const target = Number(el.dataset.target);
      const format = el.dataset.format;
      const start = performance.now();
      const duration = 1100;

      const frame = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const value = target * eased;
        if (format === 'millions') {
          el.textContent = (value / 1000000).toFixed(2).replace(/\.?0+$/, '') + 'M';
        } else {
          el.textContent = value.toFixed(2);
        }
        if (t < 1) {
          requestAnimationFrame(frame);
        }
      };

      requestAnimationFrame(frame);
    });
  }

  function toggleWahagDetails(button) {
    const panel = document.getElementById('wahag-full-story');
    if (!panel || !button) return;
    const opening = panel.hidden;
    panel.hidden = !opening;
    button.setAttribute('aria-expanded', String(opening));
    button.innerHTML = opening
      ? 'إخفاء التفاصيل الكاملة <span>−</span>'
      : 'اقرأ تفاصيل الـ Case Study كاملة <span>＋</span>';
  }

  function initWahagSlider() {
    const dots = document.getElementById('wahag-slider-dots');
    if (dots && !dots.children.length) {
      wahagSlides.forEach((_, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', `عرض الصورة ${i + 1}`);
        b.addEventListener('click', () => {
          wahagSlideIndex = i;
          renderWahagSlide();
        });
        dots.appendChild(b);
      });
    }
    renderWahagSlide();
  }

  /* Unified Case-Study View Router */
  const CASE_ROUTES = {
    '#case-course-creators': {
      bodyClass: 'creator-case-open',
      viewId: 'case-course-creators-view',
      state: { creatorCaseView: true }
    },
    '#case-home-living': {
      bodyClass: 'case-open',
      viewId: 'case-home-living-view',
      state: { caseView: true }
    },
    '#case-toys': {
      bodyClass: 'case-open',
      viewId: 'case-toys-view',
      state: { caseView: 'toys' }
    },
    '#case-wahag': {
      bodyClass: 'wahag-case-open',
      viewId: 'case-wahag-view',
      state: { wahagCase: true },
      onOpen: () => {
        renderWahagSlide();
        animateWahagCounters();
      }
    }
  };

  const ALL_CASE_BODY_CLASSES = ['case-open', 'creator-case-open', 'wahag-case-open'];
  const ALL_CASE_VIEW_IDS = [
    'case-course-creators-view',
    'case-home-living-view',
    'case-toys-view',
    'case-wahag-view'
  ];

  function clearCaseViews() {
    ALL_CASE_BODY_CLASSES.forEach((cls) => document.body.classList.remove(cls));
    ALL_CASE_VIEW_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.remove('active');
    });
  }

  function activateCaseByHash(hash, pushHistory) {
    clearCaseViews();
    const route = CASE_ROUTES[hash];
    if (!route) {
      if (pushHistory) {
        history.pushState({}, '', '#results');
        window.scrollTo(0, 0);
      }
      return;
    }

    document.body.classList.add(route.bodyClass);
    const view = document.getElementById(route.viewId);
    if (view) view.classList.add('active');

    if (pushHistory) {
      history.pushState(route.state, '', hash);
      window.scrollTo(0, 0);
    }

    if (typeof route.onOpen === 'function') {
      route.onOpen();
    }
  }

  function openCaseRoute(hash, event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    activateCaseByHash(hash, true);
  }

  function closeCaseRoute(event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    activateCaseByHash('#results', true);
  }

  function initCaseStudyRouter() {
    document.querySelectorAll('.creator-results-link').forEach((el) => {
      el.addEventListener('click', (e) => openCaseRoute('#case-course-creators', e));
    });
    document.querySelectorAll('.home-living-case-link:not(.toys-case-link):not(.creator-results-link):not(.wahag-case-link)').forEach((el) => {
      el.addEventListener('click', (e) => openCaseRoute('#case-home-living', e));
    });
    document.querySelectorAll('.toys-case-link').forEach((el) => {
      el.addEventListener('click', (e) => openCaseRoute('#case-toys', e));
    });
    document.querySelectorAll('.wahag-case-link').forEach((el) => {
      el.addEventListener('click', (e) => openCaseRoute('#case-wahag', e));
    });

    const syncFromHash = () => activateCaseByHash(window.location.hash, false);
    syncFromHash();
    window.addEventListener('popstate', syncFromHash);
  }

  /* Global Compatibility Exports for Inline HTML Attributes */
  window.openCreatorCoursesCase = (event) => openCaseRoute('#case-course-creators', event);
  window.closeCreatorCoursesCase = closeCaseRoute;
  window.openHomeLivingCase = (event) => openCaseRoute('#case-home-living', event);
  window.closeHomeLivingCase = closeCaseRoute;
  window.openToysCase = (event) => openCaseRoute('#case-toys', event);
  window.closeToysCase = closeCaseRoute;
  window.openWahagCase = (event) => openCaseRoute('#case-wahag', event);
  window.closeWahagCase = closeCaseRoute;
  window.toggleWahagDetails = toggleWahagDetails;
  window.moveWahagSlide = moveWahagSlide;

  /* Initialize */
  function init() {
    initFooterYear();
    initHeroCounters();
    initScrollReveals();
    initStickyHeader();
    initCreatorsMarqueeAndModal();
    initFeaturedBooksCase();
    initCertificates();
    initSharedProofLightbox();
    setupCreatorMonthCarousels();
    initWahagSlider();
    initCaseStudyRouter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
