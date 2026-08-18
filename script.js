/**
 * fab U Salon — Ultra-Luxury Women's Salon
 * Pure Vanilla JavaScript (ES6+)
 * No external dependencies required.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. Scroll Progress Bar & Header State
     ========================================================================== */
  const scrollProgress = document.getElementById('scroll-progress');
  const siteHeader = document.querySelector('.site-header');
  const backToTopBtn = document.getElementById('back-to-top');

  const handleScroll = () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPos = window.scrollY;
    
    if (totalHeight > 0 && scrollProgress) {
      const progressPercent = (scrollPos / totalHeight) * 100;
      scrollProgress.style.width = `${progressPercent}%`;
    }

    if (siteHeader) {
      if (scrollPos > 40) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ==========================================================================
     2. Smooth Scrolling & Active Navigation Links
     ========================================================================== */
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');

  const highlightNav = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelectorAll(`.nav-link[href*="${sectionId}"]`).forEach(link => {
          link.classList.add('active');
        });
      } else {
        document.querySelectorAll(`.nav-link[href*="${sectionId}"]`).forEach(link => {
          link.classList.remove('active');
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     3. Mobile Navigation Drawer
     ========================================================================== */
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleDrawer = (open) => {
    const isOpen = open !== undefined ? open : !mobileDrawer.classList.contains('open');
    if (isOpen) {
      mobileDrawer.classList.add('open');
      drawerBackdrop.classList.add('active');
      mobileToggle.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      mobileDrawer.classList.remove('open');
      drawerBackdrop.classList.remove('active');
      mobileToggle.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => toggleDrawer());
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', () => toggleDrawer(false));
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  /* ==========================================================================
     4. Signature Services Category Filter
     ========================================================================== */
  const categoryTabBtns = document.querySelectorAll('.category-tabs-wrapper .tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  categoryTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      serviceCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  /* ==========================================================================
     5. Interactive Before/After Comparison Slider
     ========================================================================== */
  const baContainer = document.getElementById('before-after-slider');
  if (baContainer) {
    const baAfter = baContainer.querySelector('.ba-image-after');
    const baHandle = baContainer.querySelector('.ba-slider-handle');
    let isDragging = false;

    const setPosition = (xPos) => {
      const rect = baContainer.getBoundingClientRect();
      let offsetX = xPos - rect.left;
      if (offsetX < 0) offsetX = 0;
      if (offsetX > rect.width) offsetX = rect.width;
      
      const percentage = (offsetX / rect.width) * 100;
      baAfter.style.width = `${percentage}%`;
      baHandle.style.left = `${percentage}%`;
    };

    // Mouse Events
    baContainer.addEventListener('mousedown', (e) => {
      isDragging = true;
      setPosition(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      setPosition(e.clientX);
    });

    // Touch Events for Mobile
    baContainer.addEventListener('touchstart', (e) => {
      isDragging = true;
      if (e.touches[0]) setPosition(e.touches[0].clientX);
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      if (e.touches[0]) setPosition(e.touches[0].clientX);
    }, { passive: true });
  }

  /* ==========================================================================
     6. Hairstyle Lookbook Lightbox Modal
     ========================================================================== */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTag = document.getElementById('lightbox-tag');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxTime = document.getElementById('lightbox-time');
  const lightboxBookBtn = document.getElementById('lightbox-book-btn');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgUrl = item.getAttribute('data-img');
      const tag = item.getAttribute('data-tag');
      const title = item.getAttribute('data-title');
      const desc = item.getAttribute('data-desc');
      const time = item.getAttribute('data-time');

      if (lightboxImg) lightboxImg.src = imgUrl;
      if (lightboxTag) lightboxTag.textContent = tag;
      if (lightboxTitle) lightboxTitle.textContent = title;
      if (lightboxDesc) lightboxDesc.textContent = desc;
      if (lightboxTime) lightboxTime.textContent = time;

      if (lightboxBookBtn) {
        lightboxBookBtn.setAttribute('data-target-service', title);
      }

      if (lightboxModal) {
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  const closeLightbox = () => {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      toggleDrawer(false);
    }
  });

  /* ==========================================================================
     7. Interactive Luxury Price Calculator
     ========================================================================== */
  const calcBaseRadios = document.querySelectorAll('input[name="calc-base"]');
  const calcAddonChecks = document.querySelectorAll('input[name="calc-addon"]');
  const calcBreakdownList = document.getElementById('calc-breakdown');
  const calcTotalPriceEl = document.getElementById('calc-total-price');
  const calcTotalDurationEl = document.getElementById('calc-total-duration');
  const calcBookBtn = document.getElementById('calc-book-cta');

  const updateCalculator = () => {
    let total = 0;
    let durationMins = 0;
    let selectedItems = [];

    // Find active base service
    calcBaseRadios.forEach(radio => {
      const label = radio.closest('.calc-radio-label');
      if (radio.checked) {
        if (label) label.classList.add('selected');
        const price = parseInt(radio.getAttribute('data-price'), 10) || 0;
        const duration = parseInt(radio.getAttribute('data-duration'), 10) || 0;
        const name = radio.getAttribute('data-name') || 'Base Service';
        total += price;
        durationMins += duration;
        selectedItems.push({ name, price });
      } else {
        if (label) label.classList.remove('selected');
      }
    });

    // Find active add-ons
    calcAddonChecks.forEach(check => {
      const label = check.closest('.calc-check-label');
      if (check.checked) {
        if (label) label.classList.add('selected');
        const price = parseInt(check.getAttribute('data-price'), 10) || 0;
        const duration = parseInt(check.getAttribute('data-duration'), 10) || 0;
        const name = check.getAttribute('data-name') || 'Add-on';
        total += price;
        durationMins += duration;
        selectedItems.push({ name, price });
      } else {
        if (label) label.classList.remove('selected');
      }
    });

    // Update Breakdown UI
    if (calcBreakdownList) {
      calcBreakdownList.innerHTML = selectedItems.map(item => `
        <li class="calc-breakdown-item">
          <span>${item.name}</span>
          <span class="text-gold">$${item.price}</span>
        </li>
      `).join('');
    }

    if (calcTotalPriceEl) {
      calcTotalPriceEl.textContent = `$${total}`;
    }

    if (calcTotalDurationEl) {
      const hours = Math.floor(durationMins / 60);
      const mins = durationMins % 60;
      let durationText = 'Estimated: ';
      if (hours > 0) durationText += `${hours} hr `;
      if (mins > 0) durationText += `${mins} min`;
      calcTotalDurationEl.textContent = durationText;
    }
  };

  calcBaseRadios.forEach(radio => radio.addEventListener('change', updateCalculator));
  calcAddonChecks.forEach(check => check.addEventListener('change', updateCalculator));
  updateCalculator();

  /* ==========================================================================
     8. VIP Texture & Style Diagnostic Matcher
     ========================================================================== */
  const stepIndicators = document.querySelectorAll('.step-indicator');
  const matcherSteps = document.querySelectorAll('.matcher-step-content');
  const matcherChoices = document.querySelectorAll('.matcher-choice-card');
  const matcherResetBtn = document.getElementById('matcher-reset-btn');

  let diagnosticState = {
    length: '',
    texture: '',
    goal: ''
  };

  matcherChoices.forEach(choice => {
    choice.addEventListener('click', () => {
      const step = choice.getAttribute('data-step');
      const value = choice.getAttribute('data-value');

      // Unselect siblings
      choice.parentElement.querySelectorAll('.matcher-choice-card').forEach(c => c.classList.remove('selected'));
      choice.classList.add('selected');

      if (step === '1') diagnosticState.length = value;
      if (step === '2') diagnosticState.texture = value;
      if (step === '3') {
        diagnosticState.goal = value;
        calculateMatchResult();
        return;
      }

      // Proceed to next step
      const nextStepNum = parseInt(step, 10) + 1;
      goToMatcherStep(nextStepNum);
    });
  });

  const goToMatcherStep = (stepNumber) => {
    stepIndicators.forEach((ind, index) => {
      if (index + 1 === stepNumber) {
        ind.classList.add('active');
      } else {
        ind.classList.remove('active');
      }
    });

    matcherSteps.forEach(stepEl => {
      if (stepEl.getAttribute('data-step-content') === String(stepNumber)) {
        stepEl.classList.add('active');
      } else {
        stepEl.classList.remove('active');
      }
    });
  };

  const calculateMatchResult = () => {
    goToMatcherStep(4); // Result step

    const resTitle = document.getElementById('match-res-title');
    const resDesc = document.getElementById('match-res-desc');
    const resStylist = document.getElementById('match-res-stylist');
    const resDuration = document.getElementById('match-res-duration');
    const resServiceInput = document.getElementById('match-book-cta');

    let recommendation = {
      title: 'Bespoke Haute French Balayage & Gloss',
      desc: 'Formulated with low-tox botanical lighteners, tailored tone contouring, and cold-pressed organic elixir sealing for dimensional radiance.',
      stylist: 'Senior Master Colorist',
      duration: '2.5 - 3 Hours'
    };

    if (diagnosticState.goal === 'anti-frizz' || diagnosticState.goal === 'repair') {
      recommendation = {
        title: 'Kérastase Chronologiste Caviar Infusion & Silk Blowout',
        desc: 'Deep cellular strand rejuvenation with biomimetic peptide caviar pearls and thermal mirror-shine polishing.',
        stylist: 'Lead Trichology Specialist',
        duration: '1.5 Hours'
      };
    } else if (diagnosticState.goal === 'volume' || diagnosticState.goal === 'cut') {
      recommendation = {
        title: 'Couture Sculpted Dry Cut & Botanical Scalp Spa',
        desc: 'Architectural feathering customized to your facial geometry, paired with invigorating aromatherapy scalp detox.',
        stylist: 'Creative Artistic Director',
        duration: '1.25 Hours'
      };
    }

    if (resTitle) resTitle.textContent = recommendation.title;
    if (resDesc) resDesc.textContent = recommendation.desc;
    if (resStylist) resStylist.textContent = recommendation.stylist;
    if (resDuration) resDuration.textContent = recommendation.duration;

    if (resServiceInput) {
      resServiceInput.setAttribute('data-target-service', recommendation.title);
    }
  };

  if (matcherResetBtn) {
    matcherResetBtn.addEventListener('click', () => {
      diagnosticState = { length: '', texture: '', goal: '' };
      matcherChoices.forEach(c => c.classList.remove('selected'));
      goToMatcherStep(1);
    });
  }

  /* ==========================================================================
     9. FAQ Accordion
     ========================================================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question-btn');
    const answer = item.querySelector('.faq-answer');

    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all others
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        const otherAnswer = otherItem.querySelector('.faq-answer');
        if (otherAnswer) otherAnswer.style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = `${answer.scrollHeight + 30}px`;
      }
    });
  });

  /* ==========================================================================
     10. Booking Form Handling & Quick-Prefill Handlers
     ========================================================================== */
  const bookingForm = document.getElementById('salon-booking-form');
  const serviceSelect = document.getElementById('service-select');
  const bookingSection = document.getElementById('booking');

  // Wire all "Book this service / CTA" buttons across cards & modals
  document.querySelectorAll('[data-target-service]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetService = btn.getAttribute('data-target-service');
      
      closeLightbox();

      if (serviceSelect && targetService) {
        // Try to match option
        let found = false;
        for (let i = 0; i < serviceSelect.options.length; i++) {
          if (serviceSelect.options[i].text.toLowerCase().includes(targetService.toLowerCase()) ||
              targetService.toLowerCase().includes(serviceSelect.options[i].text.toLowerCase())) {
            serviceSelect.selectedIndex = i;
            found = true;
            break;
          }
        }
        if (!found) {
          serviceSelect.options[0].text = `Selected: ${targetService}`;
          serviceSelect.selectedIndex = 0;
        }
      }

      if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Handle Form Submission
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('client-name');
      const serviceValue = serviceSelect ? serviceSelect.value : '';
      const dateInput = document.getElementById('appointment-date');
      const timeInput = document.getElementById('appointment-time');

      const clientName = nameInput ? nameInput.value.trim() : 'Guest';

      showToast(`Thank you, ${clientName}! Your private atelier reservation request has been received. Our concierge will confirm your session shortly.`);
      
      bookingForm.reset();
    });
  }

  /* ==========================================================================
     11. Toast Notifications
     ========================================================================== */
  const showToast = (message) => {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span style="color: var(--gold-400); font-size: 1.25rem;">✦</span>
      <span style="font-size: 0.875rem; line-height: 1.5;">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.4s ease';
      setTimeout(() => toast.remove(), 400);
    }, 4500);
  };

  /* ==========================================================================
     12. Intersection Observer for Scroll Reveals
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('active'));
  }
});
