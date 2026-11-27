/**
 * DK EVENTS & DECORATOR - Interactive JavaScript
 * Features:
 *  - Sticky Navbar on scroll with active Scrollspy
 *  - Swiper Hero Slider with auto-pan effect
 *  - Swiper Testimonial Slider
 *  - Event Packages category switcher & instant booking
 *  - Interactive Gallery Category Filtering
 *  - Lightbox for Gallery Photos (GLightbox)
 *  - Animated Number Counters (Intersection Observer)
 *  - Form Validation & WhatsApp Instant Message Generator
 *  - Quick Quote Modal with Package/Service auto-population
 *  - Back-to-Top Button & Floating WhatsApp
 *  - Mobile Nav auto-collapse on click
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize AOS (Animate On Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 850,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50
    });
  }

  /* -------------------------------------------------------------
     1. Sticky Navigation & Scroll Spy
     ------------------------------------------------------------- */
  const navbar = document.querySelector('.navbar-custom');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const navCollapse = document.getElementById('navbarContent');

  function handleScroll() {
    const scrollPos = window.scrollY;

    // Sticky Navbar
    if (scrollPos > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (scrollPos > 400) {
      if (backToTopBtn) backToTopBtn.classList.add('active');
    } else {
      if (backToTopBtn) backToTopBtn.classList.remove('active');
    }

    // Scrollspy Active link
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial run

  // Close mobile navbar on nav-link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  // Back to top click handler
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* -------------------------------------------------------------
     2. Hero Swiper Slider
     ------------------------------------------------------------- */
  if (typeof Swiper !== 'undefined') {
    new Swiper('.hero-slider', {
      loop: true,
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      speed: 1600,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false
      },
      allowTouchMove: false
    });

    /* -------------------------------------------------------------
       3. Testimonials Swiper Slider
       ------------------------------------------------------------- */
    new Swiper('.testimonials-slider', {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 25,
      speed: 900,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false
      },
      pagination: {
        el: '.testimonials-pagination',
        clickable: true
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 30
        },
        1200: {
          slidesPerView: 3,
          spaceBetween: 30
        }
      }
    });
  }

  /* -------------------------------------------------------------
     4. Animated Statistics Counters
     ------------------------------------------------------------- */
  const counterElements = document.querySelectorAll('.counter-number');
  let countersStarted = false;

  function runCounters() {
    counterElements.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 2000;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentCount = Math.floor(easeOut * target);

        counter.innerText = currentCount + (counter.getAttribute('data-suffix') || '');

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.innerText = target + (counter.getAttribute('data-suffix') || '');
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  const counterSection = document.querySelector('.about-section');
  if (counterSection && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          runCounters();
        }
      });
    }, { threshold: 0.35 });

    observer.observe(counterSection);
  } else {
    runCounters();
  }

  /* -------------------------------------------------------------
     5. Packages Category Switcher / Filter
     ------------------------------------------------------------- */
  const packageTabs = document.querySelectorAll('.package-tab-btn');
  const packageItems = document.querySelectorAll('.package-item');

  packageTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      packageTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterType = tab.getAttribute('data-package-filter');

      packageItems.forEach(item => {
        const category = item.getAttribute('data-package-category');
        if (filterType === 'all' || category === filterType) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 30);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(15px)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  /* -------------------------------------------------------------
     6. Gallery Category Filter
     ------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 30);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.92)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  /* -------------------------------------------------------------
     7. GLightbox Initialization
     ------------------------------------------------------------- */
  if (typeof GLightbox !== 'undefined') {
    GLightbox({
      selector: '.glightbox',
      touchNavigation: true,
      loop: true,
      zoomable: true
    });
  }

  /* -------------------------------------------------------------
     8. Form Validation & WhatsApp Integration
     ------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const modalQuoteForm = document.getElementById('modalQuoteForm');
  const customToast = document.getElementById('customToast');
  const toastMessage = document.getElementById('toastMessage');

  // Business WhatsApp Number
  const BUSINESS_WHATSAPP = '919876543210';

  function showToast(message, isSuccess = true) {
    if (!customToast) return;
    toastMessage.textContent = message;
    const icon = customToast.querySelector('i');
    if (icon) {
      icon.className = isSuccess ? 'bi bi-check-circle-fill text-gold' : 'bi bi-exclamation-triangle-fill text-ruby';
    }
    customToast.classList.add('show');
    setTimeout(() => {
      customToast.classList.remove('show');
    }, 4500);
  }

  function validateMobile(phone) {
    const cleanPhone = phone.replace(/\D/g, '');
    return cleanPhone.length >= 10 && cleanPhone.length <= 13;
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  // Handle Main Contact Form
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const eventType = document.getElementById('contactEventType').value;
      const eventDate = document.getElementById('contactEventDate').value;
      const location = document.getElementById('contactLocation').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (!name) {
        showToast('Please enter your full name.', false);
        document.getElementById('contactName').focus();
        return;
      }
      if (!validateMobile(phone)) {
        showToast('Please provide a valid 10-digit mobile number.', false);
        document.getElementById('contactPhone').focus();
        return;
      }
      if (email && !validateEmail(email)) {
        showToast('Please enter a valid email address.', false);
        document.getElementById('contactEmail').focus();
        return;
      }
      if (!eventType) {
        showToast('Please select your event type.', false);
        document.getElementById('contactEventType').focus();
        return;
      }

      const waText = `*Inquiry: DK Events & Decorator*%0A` +
        `👤 *Name:* ${encodeURIComponent(name)}%0A` +
        `📱 *Mobile:* ${encodeURIComponent(phone)}%0A` +
        (email ? `✉️ *Email:* ${encodeURIComponent(email)}%0A` : '') +
        `🎉 *Event Type:* ${encodeURIComponent(eventType)}%0A` +
        (eventDate ? `📅 *Date:* ${encodeURIComponent(eventDate)}%0A` : '') +
        (location ? `📍 *Location:* ${encodeURIComponent(location)}%0A` : '') +
        (message ? `📝 *Requirements:* ${encodeURIComponent(message)}%0A` : '');

      showToast('Thank you! Connecting you directly with our lead decorator on WhatsApp...', true);
      contactForm.reset();

      setTimeout(() => {
        window.open(`https://wa.me/${BUSINESS_WHATSAPP}?text=${waText}`, '_blank');
      }, 1200);
    });
  }

  // Handle Quick Modal Quote Form
  if (modalQuoteForm) {
    modalQuoteForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('modalName').value.trim();
      const phone = document.getElementById('modalPhone').value.trim();
      const eventType = document.getElementById('modalEventType').value;
      const date = document.getElementById('modalDate').value;
      const notes = document.getElementById('modalNotes') ? document.getElementById('modalNotes').value.trim() : '';

      if (!name) {
        alert('Please enter your full name.');
        return;
      }
      if (!validateMobile(phone)) {
        alert('Please enter a valid mobile number.');
        return;
      }
      if (!eventType) {
        alert('Please select an event type.');
        return;
      }

      const waText = `*Quick Quote Request - DK Events & Decorator*%0A` +
        `👤 *Name:* ${encodeURIComponent(name)}%0A` +
        `📱 *Mobile:* ${encodeURIComponent(phone)}%0A` +
        `🎉 *Event / Package:* ${encodeURIComponent(eventType)}%0A` +
        (date ? `📅 *Date:* ${encodeURIComponent(date)}%0A` : '') +
        (notes ? `📝 *Note:* ${encodeURIComponent(notes)}%0A` : '');

      const modalEl = document.getElementById('quoteModal');
      const bsModal = bootstrap.Modal.getInstance(modalEl);
      if (bsModal) bsModal.hide();

      showToast('Opening WhatsApp for your instant quote...', true);
      modalQuoteForm.reset();

      setTimeout(() => {
        window.open(`https://wa.me/${BUSINESS_WHATSAPP}?text=${waText}`, '_blank');
      }, 900);
    });
  }

  // Service pre-selection helper
  window.selectServiceForQuote = function(serviceName) {
    const modalSelect = document.getElementById('modalEventType');
    const contactSelect = document.getElementById('contactEventType');
    
    if (modalSelect) {
      for (let i = 0; i < modalSelect.options.length; i++) {
        if (modalSelect.options[i].text.toLowerCase().includes(serviceName.toLowerCase())) {
          modalSelect.selectedIndex = i;
          break;
        }
      }
    }
    if (contactSelect) {
      for (let i = 0; i < contactSelect.options.length; i++) {
        if (contactSelect.options[i].text.toLowerCase().includes(serviceName.toLowerCase())) {
          contactSelect.selectedIndex = i;
          break;
        }
      }
    }
  };

  // Package booking helper (pre-fills modal or directs to WhatsApp)
  window.bookPackage = function(packageName, price) {
    const modal = new bootstrap.Modal(document.getElementById('quoteModal'));
    const modalSelect = document.getElementById('modalEventType');
    const modalNotes = document.getElementById('modalNotes');

    if (modalNotes) {
      modalNotes.value = `Interested in ${packageName} (${price})`;
    }

    if (modalSelect) {
      // Find matching category or select closest
      for (let i = 0; i < modalSelect.options.length; i++) {
        if (packageName.toLowerCase().includes(modalSelect.options[i].value.toLowerCase().split(' ')[0])) {
          modalSelect.selectedIndex = i;
          break;
        }
      }
    }

    modal.show();
  };

  // Direct WhatsApp package inquiry helper
  window.inquirePackageOnWhatsApp = function(packageName, price) {
    const waText = `*Package Booking Inquiry: DK Events & Decorator*%0A` +
      `🎉 *Selected Package:* ${encodeURIComponent(packageName)}%0A` +
      `💰 *Starting Rate:* ${encodeURIComponent(price)}%0A` +
      `Please share availability, customized inclusions, and next steps.`;
    
    window.open(`https://wa.me/${BUSINESS_WHATSAPP}?text=${waText}`, '_blank');
  };
});
