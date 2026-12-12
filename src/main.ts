import './styles/main.css';
import {
  BEFORE_AFTER_PAIRS,
  BUSINESS_INFO,
  GALLERY_PHOTOS,
  RATING_SUMMARY,
  SERVICE_ZIPS,
  VERIFIED_REVIEWS,
  type CustomerReview,
  type GalleryPhoto,
} from './data/siteData';

// 1. Mobile Navigation Drawer
function initMobileNav(): void {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggleBtn || !drawer) return;

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
      toggleBtn.focus();
    }
  });
}

// 2. Verified Google & Yelp Reviews with Platform Filter Pills
function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderStars(count: number): string {
  const full = Math.max(0, Math.min(5, Math.round(count)));
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

function buildReviewCardHtml(review: CustomerReview): string {
  const badgeClass = review.platform === 'Google' ? 'badge-google' : 'badge-yelp';
  const ownerReplyHtml = review.ownerReply
    ? `<div class="review-owner-reply"><strong>Owner Response (Blaine):</strong> ${escapeHtml(review.ownerReply)}</div>`
    : '';

  return `
    <article class="review-card" data-platform="${review.platform}">
      <div>
        <div class="review-card-top">
          <div>
            <div class="review-stars" aria-label="${review.rating} out of 5 stars">${renderStars(review.rating)}</div>
            <span class="review-tag">${escapeHtml(review.highlightTag)}</span>
          </div>
          <span class="platform-badge ${badgeClass}">${escapeHtml(review.platform)}</span>
        </div>
        <blockquote class="review-quote" style="margin-top: 12px;">“${escapeHtml(review.quote)}”</blockquote>
      </div>
      <div>
        ${ownerReplyHtml}
        <div class="review-footer" style="${ownerReplyHtml ? 'margin-top: 12px;' : ''}">
          <div>
            <div class="review-author">${escapeHtml(review.author)}</div>
            <div class="review-meta">${escapeHtml(review.roleOrLocation ?? '')}</div>
          </div>
          <div class="review-meta">${escapeHtml(review.dateLabel)}</div>
        </div>
      </div>
    </article>
  `;
}

function buildYelpCardHtml(isYelpOnly: boolean): string {
  const { rating, reviewCount } = RATING_SUMMARY.yelp;
  return `
    <div class="yelp-transparency-card" role="region" aria-label="Yelp Rating Summary">
      <div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="platform-badge badge-yelp">Yelp Verified Summary</span>
          <strong style="font-size:1rem;color:var(--navy-900);">${rating.toFixed(1)} ★ (${reviewCount} reviews on Yelp)</strong>
        </div>
        <p style="margin:0;color:var(--slate-600);font-size:0.9rem;max-width:64ch;">
          ${
            isYelpOnly
              ? 'We never invent or paraphrase customer quotes. Because Yelp restricts automated access to individual review text, you can read all 8 public Yelp reviews directly on Yelp.'
              : 'Looking for Yelp feedback too? Read all 8 public Yelp reviews directly on Yelp—we only publish verbatim quotes we can directly verify.'
          }
        </p>
      </div>
      <a
        href="${BUSINESS_INFO.yelpSearchUrl}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn-outline btn-sm"
      >
        View on Yelp ↗
      </a>
    </div>
  `;
}

function initReviews(): void {
  const grid = document.getElementById('reviews-grid');
  const filterButtons = document.querySelectorAll<HTMLButtonElement>('[data-review-filter]');
  if (!grid || filterButtons.length === 0) return;

  const render = (filter: 'All' | 'Google' | 'Yelp') => {
    if (filter === 'Yelp') {
      grid.innerHTML = buildYelpCardHtml(true);
      return;
    }

    const filtered =
      filter === 'All'
        ? VERIFIED_REVIEWS
        : VERIFIED_REVIEWS.filter((r) => r.platform === filter);

    const cardsHtml = filtered.map(buildReviewCardHtml).join('');
    const yelpFooter = filter === 'All' ? buildYelpCardHtml(false) : '';
    grid.innerHTML = cardsHtml + yelpFooter;
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = (btn.dataset.reviewFilter as 'All' | 'Google' | 'Yelp') || 'All';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      render(value);
    });
  });

  render('All');
}

// 3. Interactive Custom Pool Care Estimator
interface EstimatorState {
  size: 'compact' | 'standard' | 'large';
  vegetation: 'minimal' | 'moderate' | 'heavy';
  usage: 'light' | 'active' | 'parties';
  equipment: 'new' | 'mid' | 'older';
  condition: 'clear' | 'cloudy' | 'green';
}

function initEstimator(): void {
  const state: EstimatorState = {
    size: 'standard',
    vegetation: 'moderate',
    usage: 'active',
    equipment: 'mid',
    condition: 'clear',
  };

  const planTagEl = document.getElementById('est-plan-tag');
  const planTitleEl = document.getElementById('est-plan-title');
  const planDescEl = document.getElementById('est-plan-desc');
  const cadenceEl = document.getElementById('est-cadence');
  const filterEl = document.getElementById('est-filter');
  const bulletsEl = document.getElementById('est-bullets');
  const sendBtn = document.getElementById('est-send-quote-btn');

  if (!planTagEl || !planTitleEl || !planDescEl || !cadenceEl || !filterEl || !bulletsEl || !sendBtn) {
    return;
  }

  let currentRecommendedService = 'Weekly Pool Maintenance';
  let currentSummaryText = '';

  const updateRecommendation = () => {
    let planTag = 'Most Popular Plan';
    let planTitle = 'Weekly Full-Service Maintenance';
    let planDesc =
      'Complete weekly brushing, netting, basket clearing, chemical balancing, and visual equipment checks tailored for West Valley desert heat.';
    let cadence = 'Weekly (Chemicals Included)';
    let filterSchedule = 'Every 3–4 Months';
    let targetService = 'Weekly Pool Maintenance';
    const bullets: string[] = [
      'Full chemical balance included (chlorine, pH, algaecide, clarifier, stain & scale preventer)',
      'Walls, steps, and tile line brushed every visit—not just floor vacuuming',
      'Complimentary visual pump, seal, and pressure gauge inspection',
    ];

    if (state.condition === 'green') {
      planTag = 'Priority Recovery + Ongoing Care';
      planTitle = 'Green-to-Clean / Acid Wash + Weekly Care';
      planDesc =
        'Your pool needs an upfront drain, debris extraction, and controlled acid wash before transitioning into weekly maintenance—saving thousands vs. resurfacing.';
      cadence = '1–2 Day Recovery → Weekly';
      targetService = 'Green-to-Clean / Acid Wash';
      bullets.unshift('Full drain, pressure wash, acid wash, and fresh startup chemistry');
      bullets.push('Flexible multi-month payment plans available on acid wash recovery');
    } else if (state.condition === 'cloudy') {
      planTag = 'Fast Water Rescue';
      planTitle = 'Cloudy Water Reset + Weekly Maintenance';
      planDesc =
        'Milky or cloudy water in Arizona heat points to depleted chlorine or clogged filtration. Blaine will diagnose the cause and restore clarity quickly.';
      cadence = 'Diagnostic Reset → Weekly';
      targetService = 'Weekly Pool Maintenance';
      bullets.unshift('Root-cause chlorine demand & filtration check before shocking');
    }

    if (state.size === 'large') {
      bullets.push('High-volume gallon chemical dosing & optimized summer pump run-time check');
    } else if (state.size === 'compact' && state.condition === 'clear' && state.vegetation === 'minimal' && state.usage === 'light') {
      planDesc =
        'Low-debris compact pools are great candidates for our streamlined Weekly Service (with 50% off your first month) or a custom Chemical-Only plan.';
    }

    if (state.vegetation === 'heavy') {
      filterSchedule = 'Every 3 Months (High-Wind)';
      bullets.push('Heavy leaf skimming, basket rinsing, and quarterly cartridge cleanings for Avondale/Goodyear winds');
    } else if (state.vegetation === 'moderate') {
      filterSchedule = 'Every 3 Months';
    }

    if (state.usage === 'parties') {
      bullets.push('Priority post-party chlorine & bacteria shock check to neutralize oils and heavy bather load');
    }

    if (state.equipment === 'older') {
      bullets.push('FREE pump & motor efficiency evaluation (older motors often run 50% less efficiently and spike APS/SRP bills)');
      if (state.condition === 'clear') {
        planTag = 'Care + Free Equipment Audit';
      }
    }

    planTagEl.textContent = planTag;
    planTitleEl.textContent = planTitle;
    planDescEl.textContent = planDesc;
    cadenceEl.textContent = cadence;
    filterEl.textContent = filterSchedule;
    bulletsEl.innerHTML = bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('');

    currentRecommendedService = targetService;
    currentSummaryText = `${planTitle} | Pool: ${state.size}, Trees: ${state.vegetation}, Usage: ${state.usage}, Equipment: ${state.equipment}, Water: ${state.condition}`;
  };

  document.querySelectorAll<HTMLButtonElement>('[data-est-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.estGroup as keyof EstimatorState;
      const val = btn.dataset.estValue;
      if (!group || !val) return;

      (state as unknown as Record<string, string>)[group] = val;

      document
        .querySelectorAll<HTMLButtonElement>(`[data-est-group="${group}"]`)
        .forEach((sib) => {
          const selected = sib === btn;
          sib.classList.toggle('is-selected', selected);
          sib.setAttribute('aria-pressed', String(selected));
        });

      updateRecommendation();
    });
  });

  sendBtn.addEventListener('click', () => {
    const serviceSelect = document.getElementById('quote-service') as HTMLSelectElement | null;
    const attachmentBox = document.getElementById('estimator-attachment');
    const attachmentText = document.getElementById('estimator-attachment-text');
    const hiddenInput = document.getElementById('quote-estimator-summary') as HTMLInputElement | null;

    if (serviceSelect) {
      serviceSelect.value = currentRecommendedService;
    }
    if (hiddenInput) {
      hiddenInput.value = currentSummaryText;
    }
    if (attachmentBox && attachmentText) {
      attachmentText.textContent = `Custom scope attached: ${currentSummaryText}`;
      attachmentBox.classList.add('is-visible');
    }

    const quoteSection = document.getElementById('quote');
    quoteSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      document.getElementById('quote-name')?.focus();
    }, 450);
  });

  updateRecommendation();
}

// 4. Before/After Sliders & Filterable Transformations Gallery + Lightbox
function initBeforeAfterSliders(): void {
  const container = document.getElementById('before-after-grid');
  if (!container) return;

  container.innerHTML = BEFORE_AFTER_PAIRS.map(
    (pair, idx) => `
      <article class="ba-card">
        <div class="ba-stage" data-ba-stage="${idx}">
          <img class="ba-img" src="${pair.beforeSrc}" alt="${escapeHtml(pair.beforeAlt)}" loading="lazy" />
          <div class="ba-after-wrap" data-ba-after="${idx}">
            <img class="ba-img" src="${pair.afterSrc}" alt="${escapeHtml(pair.afterAlt)}" loading="lazy" />
          </div>
          <div class="ba-divider" data-ba-divider="${idx}"></div>
          <div class="ba-handle" data-ba-handle="${idx}" aria-hidden="true">↔</div>
          <span class="ba-label ba-label-before">Before</span>
          <span class="ba-label ba-label-after">After Mr. Klean</span>
          <input
            type="range"
            min="5"
            max="95"
            value="50"
            class="ba-range"
            aria-label="Compare before and after for ${escapeHtml(pair.title)}"
            data-ba-range="${idx}"
          />
        </div>
        <div class="ba-caption">
          <h3>${escapeHtml(pair.title)}</h3>
          <p>${escapeHtml(pair.subtitle)}</p>
        </div>
      </article>
    `
  ).join('');

  container.querySelectorAll<HTMLInputElement>('[data-ba-range]').forEach((slider) => {
    const idx = slider.dataset.baRange;
    const afterWrap = container.querySelector<HTMLElement>(`[data-ba-after="${idx}"]`);
    const divider = container.querySelector<HTMLElement>(`[data-ba-divider="${idx}"]`);
    const handle = container.querySelector<HTMLElement>(`[data-ba-handle="${idx}"]`);

    const applyPosition = (val: number) => {
      if (afterWrap) afterWrap.style.clipPath = `inset(0 0 0 ${val}%)`;
      if (divider) divider.style.left = `${val}%`;
      if (handle) handle.style.left = `${val}%`;
    };

    slider.addEventListener('input', () => applyPosition(Number(slider.value)));
    applyPosition(50);
  });
}

function initGalleryAndLightbox(): void {
  const grid = document.getElementById('gallery-grid');
  const filterBtns = document.querySelectorAll<HTMLButtonElement>('[data-gallery-filter]');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img') as HTMLImageElement | null;
  const lbTitle = document.getElementById('lightbox-title');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  if (!grid) return;

  let activePhotos: GalleryPhoto[] = GALLERY_PHOTOS;
  let currentIndex = 0;

  const openLightbox = (index: number) => {
    if (!lightbox || !lbImg || !lbTitle || !lbCaption) return;
    currentIndex = (index + activePhotos.length) % activePhotos.length;
    const item = activePhotos[currentIndex];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbTitle.textContent = item.title;
    lbCaption.textContent = item.caption;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    lbClose?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  const renderGallery = (category: string) => {
    activePhotos =
      category === 'all'
        ? GALLERY_PHOTOS
        : GALLERY_PHOTOS.filter((p) => p.category === category);

    grid.innerHTML = activePhotos
      .map(
        (photo, idx) => `
          <button type="button" class="gallery-item" data-gallery-idx="${idx}" aria-label="View full photo: ${escapeHtml(photo.title)}">
            <div class="gallery-thumb">
              <img src="${photo.src}" alt="${escapeHtml(photo.alt)}" loading="lazy" />
              <span class="gallery-badge">${escapeHtml(photo.badge)}</span>
            </div>
            <div class="gallery-meta">
              <h4>${escapeHtml(photo.title)}</h4>
              <p>${escapeHtml(photo.caption)}</p>
            </div>
          </button>
        `
      )
      .join('');

    grid.querySelectorAll<HTMLButtonElement>('[data-gallery-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(Number(btn.dataset.galleryIdx));
      });
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.galleryFilter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderGallery(cat);
    });
  });

  lbClose?.addEventListener('click', closeLightbox);
  lbPrev?.addEventListener('click', () => openLightbox(currentIndex - 1));
  lbNext?.addEventListener('click', () => openLightbox(currentIndex + 1));

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
  });

  renderGallery('all');
}

// 5. FAQ Accordion
function initFaqAccordion(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-faq-trigger]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      if (!panelId) return;
      const panel = document.getElementById(panelId);
      if (!panel) return;

      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
      panel.classList.toggle('is-open', !expanded);
    });
  });
}

// 6. Quick Quote Form Validation & Cloudflare Workers /api/quote Submission
function initQuoteForm(): void {
  const form = document.getElementById('quote-form') as HTMLFormElement | null;
  if (!form) return;

  const nameInput = document.getElementById('quote-name') as HTMLInputElement;
  const phoneInput = document.getElementById('quote-phone') as HTMLInputElement;
  const cityInput = document.getElementById('quote-city') as HTMLInputElement;
  const serviceSelect = document.getElementById('quote-service') as HTMLSelectElement;
  const estimatorHidden = document.getElementById('quote-estimator-summary') as HTMLInputElement;
  const honeypotInput = document.getElementById('quote-website') as HTMLInputElement;
  const submitBtn = document.getElementById('quote-submit-btn') as HTMLButtonElement;
  const feedbackEl = document.getElementById('quote-feedback');
  const clearEstBtn = document.getElementById('estimator-clear-btn');
  const attachmentBox = document.getElementById('estimator-attachment');

  clearEstBtn?.addEventListener('click', () => {
    if (estimatorHidden) estimatorHidden.value = '';
    attachmentBox?.classList.remove('is-visible');
  });

  // Quick-select service CTAs across the page
  document.querySelectorAll<HTMLElement>('[data-select-service]').forEach((el) => {
    el.addEventListener('click', () => {
      const svc = el.dataset.selectService;
      if (svc && serviceSelect) {
        serviceSelect.value = svc;
      }
      document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => nameInput?.focus(), 420);
    });
  });

  const setFieldError = (input: HTMLElement, errorId: string, msg: string) => {
    const errEl = document.getElementById(errorId);
    if (msg) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      if (errEl) errEl.textContent = msg;
    } else {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
      if (errEl) errEl.textContent = '';
    }
  };

  const validate = (): boolean => {
    let valid = true;
    const nameVal = nameInput.value.trim();
    const phoneDigits = phoneInput.value.replace(/\D/g, '');
    const cityVal = cityInput.value.trim();
    const serviceVal = serviceSelect.value.trim();

    if (nameVal.length < 2) {
      setFieldError(nameInput, 'err-name', 'Please enter your full name.');
      valid = false;
    } else {
      setFieldError(nameInput, 'err-name', '');
    }

    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      setFieldError(phoneInput, 'err-phone', 'Enter a valid 10-digit phone number (e.g., 480-555-0199).');
      valid = false;
    } else {
      setFieldError(phoneInput, 'err-phone', '');
    }

    if (cityVal.length < 2) {
      setFieldError(cityInput, 'err-city', 'Enter your city or zip code (e.g., Avondale or 85392).');
      valid = false;
    } else {
      setFieldError(cityInput, 'err-city', '');
    }

    if (!serviceVal) {
      setFieldError(serviceSelect, 'err-service', 'Please select the service you need.');
      valid = false;
    } else {
      setFieldError(serviceSelect, 'err-service', '');
    }

    return valid;
  };

  // Clear inline errors on input
  nameInput.addEventListener('input', () => setFieldError(nameInput, 'err-name', ''));
  phoneInput.addEventListener('input', () => setFieldError(phoneInput, 'err-phone', ''));
  cityInput.addEventListener('input', () => setFieldError(cityInput, 'err-city', ''));
  serviceSelect.addEventListener('change', () => setFieldError(serviceSelect, 'err-service', ''));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!feedbackEl) return;

    feedbackEl.className = 'form-feedback';
    feedbackEl.textContent = '';

    if (!validate()) {
      feedbackEl.className = 'form-feedback is-error';
      feedbackEl.textContent = 'Please complete all 4 required fields above to request your free estimate.';
      return;
    }

    const payload = {
      fullName: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      cityZip: cityInput.value.trim(),
      serviceNeeded: serviceSelect.value,
      estimatorSummary: estimatorHidden?.value ?? '',
      website: honeypotInput?.value ?? '',
    };

    submitBtn.disabled = true;
    const originalLabel = submitBtn.textContent ?? 'Get My Free Estimate';
    submitBtn.textContent = 'Sending Request...';

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get('content-type') ?? '';
      if (contentType.includes('application/json')) {
        const data = (await response.json()) as {
          ok: boolean;
          referenceId?: string;
          message?: string;
          error?: string;
        };

        if (!response.ok || !data.ok) {
          throw new Error(data.error || 'Could not submit request. Please call (480) 795-9953.');
        }

        feedbackEl.className = 'form-feedback is-success';
        feedbackEl.innerHTML = `<strong>Request Received (Ref #${escapeHtml(data.referenceId ?? 'MK')})</strong><br>${escapeHtml(
          data.message ??
            `Thanks, ${payload.fullName}! Blaine will reach out shortly. Need immediate help? Call (480) 795-9953.`
        )}`;
        form.reset();
        attachmentBox?.classList.remove('is-visible');
      } else {
        // Static dev server fallback when Worker route is not proxied
        const fallbackRef = `MK-${Date.now().toString(36).toUpperCase().slice(-5)}`;
        feedbackEl.className = 'form-feedback is-success';
        feedbackEl.innerHTML = `<strong>Estimate Request Ready (Ref #${fallbackRef})</strong><br>Thanks, ${escapeHtml(
          payload.fullName.split(' ')[0]
        )}! Your ${escapeHtml(payload.serviceNeeded.toLowerCase())} request for ${escapeHtml(
          payload.cityZip
        )} is validated. For the fastest response, tap to call or text Blaine directly at <a href="${
          BUSINESS_INFO.phoneHref
        }" style="text-decoration:underline;font-weight:700;">${BUSINESS_INFO.phoneDisplay}</a>.`;
        form.reset();
        attachmentBox?.classList.remove('is-visible');
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to send right now. Please call Blaine directly at (480) 795-9953.';
      feedbackEl.className = 'form-feedback is-error';
      feedbackEl.textContent = message;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });
}

// 7. Interactive West Valley ZIP Code Service Checker + URL Query Prefill
function initZipChecker(): void {
  const form = document.getElementById('zip-checker-form') as HTMLFormElement | null;
  const input = document.getElementById('zip-checker-input') as HTMLInputElement | null;
  const resultEl = document.getElementById('zip-checker-result');
  const cityInput = document.getElementById('quote-city') as HTMLInputElement | null;

  // Support deep links from local city landing pages (e.g., index.html?city=Goodyear+85338#quote)
  const params = new URLSearchParams(window.location.search);
  const prefillCity = params.get('city');
  const prefillService = params.get('service');
  if (prefillCity && cityInput) {
    cityInput.value = prefillCity;
  }
  const serviceSelect = document.getElementById('quote-service') as HTMLSelectElement | null;
  if (prefillService && serviceSelect) {
    serviceSelect.value = prefillService;
  }

  if (!form || !input || !resultEl) return;

  const showZipResult = (raw: string) => {
    const zip = raw.replace(/\D/g, '').slice(0, 5);
    if (zip.length !== 5) {
      resultEl.className = 'zip-result is-warn';
      resultEl.innerHTML = 'Please enter a valid 5-digit Arizona ZIP code (for example: <strong>85392</strong>, <strong>85338</strong>, or <strong>85340</strong>).';
      return;
    }

    const match = SERVICE_ZIPS[zip];
    if (match) {
      const badge =
        match.tier === 'core'
          ? 'Core Weekly Route · 50% Off First Month Eligible'
          : 'West Valley Extended Route · Free Equipment Inspection';

      resultEl.className = 'zip-result is-match';
      resultEl.innerHTML = `
        <div class="zip-result-inner">
          <div>
            <span class="zip-result-badge">${escapeHtml(badge)}</span>
            <strong>Yes! Blaine services ${escapeHtml(match.city)} (${escapeHtml(match.zip)})</strong>
            <p>Covering ${escapeHtml(match.neighborhoods)} for weekly cleaning, green-to-clean acid washes, and pump repair.</p>
          </div>
          <div class="zip-result-actions">
            <button type="button" class="btn btn-primary btn-sm" data-zip-prefill="${escapeHtml(`${match.city}, AZ ${match.zip}`)}">
              Get Quote for ${escapeHtml(match.zip)}
            </button>
            <a href="${match.pageHref}" class="btn btn-outline btn-sm">View ${escapeHtml(match.city)} Details</a>
          </div>
        </div>
      `;

      const prefillBtn = resultEl.querySelector<HTMLButtonElement>('[data-zip-prefill]');
      prefillBtn?.addEventListener('click', () => {
        if (cityInput && prefillBtn.dataset.zipPrefill) {
          cityInput.value = prefillBtn.dataset.zipPrefill;
        }
        document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => document.getElementById('quote-name')?.focus(), 420);
      });
    } else if (zip.startsWith('85')) {
      resultEl.className = 'zip-result is-info';
      resultEl.innerHTML = `
        <div class="zip-result-inner">
          <div>
            <strong>Valley Availability Check for ${escapeHtml(zip)}</strong>
            <p>Our core routes are in Avondale, Goodyear, and the West Valley, and Blaine also handles select Phoenix metro, indoor, and commercial pools. Call or text to check route openings!</p>
          </div>
          <div class="zip-result-actions">
            <a href="${BUSINESS_INFO.phoneHref}" class="btn btn-call btn-sm">Call ${BUSINESS_INFO.phoneDisplay}</a>
          </div>
        </div>
      `;
    } else {
      resultEl.className = 'zip-result is-warn';
      resultEl.innerHTML = `ZIP code <strong>${escapeHtml(zip)}</strong> appears to be outside the Phoenix West Valley service area. Have a pool in Avondale, Goodyear, or Maricopa County? Call <a href="${BUSINESS_INFO.phoneHref}" style="font-weight:700;text-decoration:underline;">${BUSINESS_INFO.phoneDisplay}</a>.`;
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showZipResult(input.value);
  });

  document.querySelectorAll<HTMLButtonElement>('[data-quick-zip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const z = btn.dataset.quickZip ?? '';
      input.value = z;
      showZipResult(z);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initReviews();
  initEstimator();
  initBeforeAfterSliders();
  initGalleryAndLightbox();
  initFaqAccordion();
  initQuoteForm();
  initZipChecker();
});
