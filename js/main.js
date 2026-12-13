/* ==========================================================================
   TIWARI & TIWARI LAW CHAMBERS - JAVASCRIPT
   Advocates, High Court of Judicature at Allahabad
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  ensureFloatingActions();
  ensureConsultationModal();
  initHeroSlider();
  initBCIDisclaimer();
  initMobileNavigation();
  initConsultationModal();
  initContactForms();
  initActiveNav();
});

/**
 * 0a. Hero Image Slider (Auto-advance, Arrows, Dots, Touch Swipe)
 */
function initHeroSlider() {
  const slidesContainer = document.getElementById('heroSlides');
  if (!slidesContainer) return;

  const slides = Array.from(slidesContainer.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.hero-dot-btn'));
  const prevBtn = document.getElementById('heroPrevBtn');
  const nextBtn = document.getElementById('heroNextBtn');
  const sliderSection = document.querySelector('.hero-slider-section');

  if (slides.length <= 1) return;

  let currentIndex = 0;
  let autoPlayTimer = null;
  const INTERVAL_MS = 6500;

  function goToSlide(index) {
    const targetIndex = (index + slides.length) % slides.length;
    if (targetIndex === currentIndex) return;

    slides[currentIndex].classList.remove('active');
    if (dots[currentIndex]) {
      dots[currentIndex].classList.remove('active');
      dots[currentIndex].setAttribute('aria-selected', 'false');
    }

    currentIndex = targetIndex;
    slides[currentIndex].classList.add('active');
    if (dots[currentIndex]) {
      dots[currentIndex].classList.add('active');
      dots[currentIndex].setAttribute('aria-selected', 'true');
    }
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, INTERVAL_MS);
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      startAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      startAutoPlay();
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      goToSlide(idx);
      startAutoPlay();
    });
  });

  if (sliderSection) {
    sliderSection.addEventListener('mouseenter', stopAutoPlay);
    sliderSection.addEventListener('mouseleave', startAutoPlay);

    // Touch swipe support for mobile devices
    let touchStartX = 0;
    sliderSection.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    sliderSection.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        goToSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
        startAutoPlay();
      }
    }, { passive: true });
  }

  startAutoPlay();
}

/**
 * 0. Ensure Floating Quick Actions (WhatsApp & Click-to-Call) on all pages
 */
function ensureFloatingActions() {
  if (document.querySelector('.floating-actions')) return;

  const floatDiv = document.createElement('div');
  floatDiv.className = 'floating-actions';
  floatDiv.innerHTML = `
    <a href="https://wa.me/919532435231?text=Hello%20Tiwari%20%26%20Tiwari%20Law%20Chambers,%20I%20would%20like%20to%20consult%20regarding%20a%20legal%20matter." target="_blank" rel="noopener noreferrer" class="floating-btn float-whatsapp" aria-label="Chat on WhatsApp">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.634.058-1.577-.33-.807-.333-1.464-.81-2.091-1.434-.637-.633-1.119-1.303-1.455-2.115-.395-.951-.376-1.275-.328-1.587.053-.332.417-1.017.821-1.161.144-.05.309-.074.453-.074.124 0 .248.006.353.018.118.014.275-.044.431.332.164.394.557 1.359.605 1.459.049.099.082.217.017.348-.066.13-.099.213-.198.329-.098.117-.208.261-.297.35-.1.101-.205.21-.088.411.117.201.52 1.05 1.116 1.644.767.765 1.417 1.002 1.618 1.102.201.099.319.088.437-.048.117-.136.504-.585.638-.785.134-.2.27-.168.455-.099.186.069 1.175.554 1.378.656.203.102.339.151.389.237.049.086.049.502-.095.907z"/>
      </svg>
    </a>
    <a href="tel:+919532435231" class="floating-btn float-call" aria-label="Call Advocate">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
      </svg>
    </a>
  `;
  document.body.appendChild(floatDiv);
}

/**
 * 0b. Ensure Consultation Modal is present across all pages
 */
function ensureConsultationModal() {
  if (document.getElementById('consultationModal')) return;

  const modalDiv = document.createElement('div');
  modalDiv.className = 'modal-overlay consultation-modal';
  modalDiv.id = 'consultationModal';
  modalDiv.innerHTML = `
    <div class="modal-dialog">
      <div class="modal-header">
        <div class="crest-mini">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2v20M2 7l10-5 10 5M6 16l-4-9 4-1M18 16l4-9-4-1M2 17h8M14 17h8"></path>
          </svg>
        </div>
        <div>
          <h3>Book a Legal Consultation</h3>
          <p style="font-size: 0.78rem; color: var(--gold-light);">Tiwari & Tiwari Law Chambers • Allahabad High Court</p>
        </div>
        <button class="btn-close-modal" style="margin-left: auto; background: none; border: none; color: #fff; cursor: pointer; font-size: 1.5rem;">&times;</button>
      </div>

      <div class="modal-body">
        <form id="consultationForm">
          <div class="form-group">
            <label class="form-label" style="color: #fff;">Full Name *</label>
            <input type="text" name="name" class="form-control" placeholder="Your full name" required>
          </div>
          <div class="form-group">
            <label class="form-label" style="color: #fff;">Mobile Number *</label>
            <input type="tel" name="phone" class="form-control" placeholder="+91 95324 35231" required>
          </div>
          <div class="form-group">
            <label class="form-label" style="color: #fff;">Preferred Counsel</label>
            <select name="counsel" class="form-control">
              <option value="sahab">Advocate Sahab Tiwari (40+ Years Practice)</option>
              <option value="saurabh">Advocate Saurabh Tiwari (Ex-VP HCBA)</option>
              <option value="any">Either Counsel (As available)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" style="color: #fff;">Legal Category *</label>
            <select name="category" class="form-control" required>
              <option value="" disabled selected>Select category</option>
              <option value="criminal">Criminal Law (Bail / Quashing / Trial)</option>
              <option value="civil">Civil & Property Dispute</option>
              <option value="banking">Banking & SARFAESI Matter</option>
              <option value="service">Service & Employment Matter (Art. 226)</option>
              <option value="constitutional">Constitutional Writ Petition</option>
              <option value="drafting">Legal Drafting / Formal Opinion</option>
              <option value="other">Other High Court Matter</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" style="color: #fff;">Summary of Query *</label>
            <textarea name="summary" class="form-control" placeholder="Briefly outline your case or query..." required></textarea>
          </div>
          <button type="submit" class="btn btn-gold" style="width: 100%; margin-top: 1rem;">
            Send Request via WhatsApp
          </button>
        </form>
      </div>
    </div>
  `;
  document.body.appendChild(modalDiv);
}

/**
 * 1. Bar Council of India (BCI) Compliance Disclaimer
 */
function initBCIDisclaimer() {
  const disclaimerModal = document.getElementById('disclaimerModal');
  const btnAccept = document.getElementById('btnAcceptDisclaimer');
  const btnTrigger = document.getElementById('btnOpenDisclaimer');
  const STORAGE_KEY = 'tiwari_chambers_bci_disclaimer_v1';

  if (!disclaimerModal) return;

  const hasAccepted = localStorage.getItem(STORAGE_KEY);

  // Show if not previously accepted
  if (!hasAccepted) {
    setTimeout(() => {
      disclaimerModal.classList.add('active');
    }, 250);
  }

  if (btnAccept) {
    btnAccept.addEventListener('click', () => {
      localStorage.setItem(STORAGE_KEY, 'true');
      disclaimerModal.classList.remove('active');
      showToast('Welcome to Tiwari & Tiwari Law Chambers.');
    });
  }

  // Footer trigger to review disclaimer anytime
  if (btnTrigger) {
    btnTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      disclaimerModal.classList.add('active');
    });
  }

  // Close when clicking backdrop if already accepted previously
  disclaimerModal.addEventListener('click', (e) => {
    if (e.target === disclaimerModal && localStorage.getItem(STORAGE_KEY)) {
      disclaimerModal.classList.remove('active');
    }
  });
}

/**
 * 2. Responsive Mobile Navigation
 */
function initMobileNavigation() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const isExpanded = navMenu.classList.contains('active');
    toggleBtn.setAttribute('aria-expanded', isExpanded);
    toggleBtn.innerHTML = isExpanded 
      ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
      : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        toggleBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
      }
    });
  });
}

/**
 * 3. Consultation Booking Modal Listeners
 */
function initConsultationModal() {
  const modal = document.getElementById('consultationModal');
  const openButtons = document.querySelectorAll('.btn-book-consultation, [data-modal="consultation"]');

  if (!modal) return;

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active');
    });
  });

  const closeButtons = modal.querySelectorAll('.btn-close-modal');
  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}

/**
 * 4. Contact & Consultation Form Handling -> Direct WhatsApp Dispatch
 */
const CHAMBERS_WHATSAPP_NUMBER = '919532435231';

function buildWhatsAppConsultationUrl(form, title) {
  const lines = [
    `*${title}*`,
    '_Tiwari & Tiwari Law Chambers • Allahabad High Court_',
    ''
  ];

  const groups = form.querySelectorAll('.form-group');
  groups.forEach(group => {
    const labelEl = group.querySelector('.form-label');
    const fieldEl = group.querySelector('input, select, textarea');
    if (!fieldEl) return;

    const label = labelEl ? labelEl.textContent.replace(/\*/g, '').trim() : 'Detail';
    let value = '';

    if (fieldEl.tagName === 'SELECT') {
      const selectedOption = fieldEl.options[fieldEl.selectedIndex];
      value = selectedOption && !selectedOption.disabled ? selectedOption.textContent.trim() : '';
    } else {
      value = fieldEl.value.trim();
    }

    if (value) {
      lines.push(`*${label}:* ${value}`);
    }
  });

  return `https://wa.me/${CHAMBERS_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function initContactForms() {
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!form) return;

    if (form.id === 'consultationForm' || form.id === 'mainContactForm') {
      e.preventDefault();

      const isModal = form.id === 'consultationForm';
      const title = isModal ? 'New Consultation Request' : 'New Chamber Inquiry';
      const waUrl = buildWhatsAppConsultationUrl(form, title);

      if (isModal) {
        const modal = document.getElementById('consultationModal');
        if (modal) modal.classList.remove('active');
      }

      const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
      if (!popup) {
        window.location.href = waUrl;
      }

      form.reset();
      showToast('Opening WhatsApp to send your consultation details to Tiwari & Tiwari Chambers.');
    }
  });
}

/**
 * 5. Highlight Current Active Navigation Link
 */
function initActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/**
 * 6. Global Toast Notification Helper
 */
function showToast(message) {
  let toast = document.querySelector('.toast-msg');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#dfbe7d" stroke-width="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span class="toast-text">${message}</span>
    `;
    document.body.appendChild(toast);
  } else {
    toast.querySelector('.toast-text').textContent = message;
  }

  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}
