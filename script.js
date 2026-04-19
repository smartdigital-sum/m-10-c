/* ==========================================================================
   ROAM — Road Trip & Self-Drive | script.js
========================================================================== */

const CONFIG = {
  whatsapp: 'https://wa.me/919876543210',
  phone: '+919876543210',
  formStorageKey: 'roam_booking_draft',
  prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
};

const routeData = {
  1: {
    title: "Leh–Manali Highway",
    region: "Himalayas",
    distance: "479 km",
    duration: "7–10 Days",
    difficulty: "Expert",
    price: "₹28,000",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=85&auto=format&fit=crop",
    desc: "One of the world's most dramatic mountain highways. Cross five high-altitude passes including Rohtang and Baralacha La, camp beside glacial rivers, and arrive in the moonscape of Leh.",
    highlights: ["Rohtang Pass (3,978m)", "Baralacha La (4,890m)", "Sarchu Campsite", "Magnetic Hill", "Pangong Lake detour"]
  },
  2: {
    title: "Spiti Valley Loop",
    region: "Himachal Pradesh",
    distance: "650 km",
    duration: "8–12 Days",
    difficulty: "Expert",
    price: "₹32,000",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85&auto=format&fit=crop",
    desc: "A high-altitude cold desert loop through ancient Buddhist monasteries, mud-brick villages, and some of the most surreal landscapes on the planet.",
    highlights: ["Key Monastery", "Chandratal Lake", "Kaza Village", "Kunzum Pass (4,590m)", "Pin Valley"]
  },
  3: {
    title: "Coastal Karnataka Drive",
    region: "West Coast India",
    distance: "320 km",
    duration: "4–5 Days",
    difficulty: "Beginner",
    price: "₹14,500",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85&auto=format&fit=crop",
    desc: "Cruise along the Konkan coast — pristine beaches, ancient temples, fresh seafood shacks, and lush Western Ghats as your backdrop.",
    highlights: ["Gokarna Beach", "Murudeshwar Temple", "Udupi Cuisine Trail", "Malpe Beach", "St. Mary's Island"]
  },
  4: {
    title: "Rajasthan Desert Circuit",
    region: "Northwest India",
    distance: "1,100 km",
    duration: "10–14 Days",
    difficulty: "Intermediate",
    price: "₹38,000",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200&q=85&auto=format&fit=crop",
    desc: "A grand loop through the golden cities of Rajasthan — forts, palaces, sand dunes, and camel trails. The ultimate Indian road trip.",
    highlights: ["Jaisalmer Fort", "Sam Sand Dunes", "Jodhpur Blue City", "Pushkar Lake", "Ranthambore Tiger Reserve"]
  },
  5: {
    title: "Northeast Backroads",
    region: "Assam & Meghalaya",
    distance: "900 km",
    duration: "10–12 Days",
    difficulty: "Intermediate",
    price: "₹35,000",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=85&auto=format&fit=crop",
    desc: "Misty hills, living root bridges, tea gardens, and the world's wettest place. Northeast India's backroads are unlike anywhere else on Earth.",
    highlights: ["Cherrapunji Waterfalls", "Living Root Bridge", "Kaziranga Safari", "Dawki Crystal River", "Mawlynnong Village"]
  },
  6: {
    title: "Coorg–Ooty Loop",
    region: "South India",
    distance: "280 km",
    duration: "3–4 Days",
    difficulty: "Beginner",
    price: "₹12,000",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=85&auto=format&fit=crop",
    desc: "A short but stunning loop through coffee estates, misty hill stations, and winding ghat roads. Perfect for a weekend escape.",
    highlights: ["Coorg Coffee Estates", "Abbey Falls", "Ooty Botanical Garden", "Doddabetta Peak", "Pykara Lake"]
  }
};

document.addEventListener('DOMContentLoaded', () => {

  // 1. Scroll progress + navbar + scroll-top + parallax + scroll-spy
  const scrollBar = document.getElementById('scrollBar');
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const heroImg = document.querySelector('.hero-img');
  const navLinkEls = document.querySelectorAll('.nav-links a');
  const sections = Array.from(navLinkEls).map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      scrollBar.style.width = (y / docH) * 100 + '%';
      navbar.classList.toggle('scrolled', y > 50);
      scrollTopBtn.classList.toggle('visible', y > 500);

      // Subtle hero parallax
      if (heroImg && y < window.innerHeight && !CONFIG.prefersReducedMotion) {
        heroImg.style.transform = `scale(1.04) translateY(${y * 0.25}px)`;
      }

      // Scroll-spy: find the section currently in view
      let activeId = '';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) { activeId = sec.id; break; }
      }
      navLinkEls.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + activeId);
      });

      ticking = false;
    });
  });

  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // 2. Mobile menu
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const closeMobileMenu = () => {
    navLinks.classList.remove('mobile-open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  };
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('mobile-open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobileMenu));
  document.addEventListener('click', e => {
    if (!navLinks.classList.contains('mobile-open')) return;
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) closeMobileMenu();
  });

  // 3. Hero search — dropdown + keyboard nav + submit
  const heroSearch = document.getElementById('heroSearch');
  const searchDropdown = document.getElementById('searchDropdown');
  const searchBtn = document.getElementById('searchBtn');
  const searchItems = () => Array.from(document.querySelectorAll('.search-item'));
  let searchIdx = -1;

  const setSearchActive = (i) => {
    const items = searchItems();
    items.forEach(el => el.classList.remove('kb-active'));
    if (i >= 0 && items[i]) {
      items[i].classList.add('kb-active');
      items[i].scrollIntoView({ block: 'nearest' });
    }
    searchIdx = i;
  };

  const submitHeroSearch = () => {
    const v = heroSearch.value.trim();
    if (!v) { heroSearch.focus(); return; }
    const routeSel = document.getElementById('bRoute');
    const match = Array.from(routeSel.options).find(o => o.value.toLowerCase() === v.toLowerCase());
    routeSel.value = match ? match.value : 'Custom Route';
    searchDropdown.classList.remove('active');
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('bName').focus(), 700);
  };

  if (heroSearch) {
    heroSearch.addEventListener('focus', () => searchDropdown.classList.add('active'));
    heroSearch.addEventListener('input', () => { setSearchActive(-1); });
    document.addEventListener('click', e => {
      if (!heroSearch.contains(e.target) && !searchDropdown.contains(e.target))
        searchDropdown.classList.remove('active');
    });
    searchItems().forEach((item, i) => {
      item.addEventListener('click', () => {
        heroSearch.value = item.dataset.val;
        searchDropdown.classList.remove('active');
        submitHeroSearch();
      });
      item.addEventListener('mouseenter', () => setSearchActive(i));
    });
    heroSearch.addEventListener('keydown', e => {
      const items = searchItems();
      if (e.key === 'ArrowDown') { e.preventDefault(); setSearchActive(Math.min(searchIdx + 1, items.length - 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setSearchActive(Math.max(searchIdx - 1, 0)); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        if (searchIdx >= 0 && items[searchIdx]) heroSearch.value = items[searchIdx].dataset.val;
        submitHeroSearch();
      } else if (e.key === 'Escape') {
        searchDropdown.classList.remove('active'); heroSearch.blur();
      }
    });
    searchBtn.addEventListener('click', submitHeroSearch);
  }

  // 4. Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -80px 0px', threshold: 0.1 });
  reveals.forEach(el => revealObs.observe(el));

  // 5. Route filter
  const ftabs = document.querySelectorAll('.ftab');
  const routeCards = document.querySelectorAll('.route-card');
  ftabs.forEach(tab => {
    tab.addEventListener('click', () => {
      ftabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const filter = tab.dataset.filter;
      routeCards.forEach((card, i) => {
        const show = filter === 'all' || card.dataset.category === filter;
        if (show) {
          card.style.display = '';
          card.style.animation = 'none';
          requestAnimationFrame(() => {
            card.style.animation = `cardFadeIn 0.5s ${i * 60}ms both cubic-bezier(0.25,1,0.5,1)`;
          });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 6. Stats counter
  let counted = false;
  const statNums = document.querySelectorAll('.stat-big');
  const statsObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !counted) {
      counted = true;
      statNums.forEach(el => {
        const target = +el.dataset.target;
        const duration = CONFIG.prefersReducedMotion ? 0 : 2000;
        if (!duration) { el.textContent = target.toLocaleString(); return; }
        const inc = target / (duration / 16);
        let cur = 0;
        const tick = () => {
          cur += inc;
          if (cur < target) { el.textContent = Math.ceil(cur).toLocaleString(); requestAnimationFrame(tick); }
          else el.textContent = target.toLocaleString();
        };
        tick();
      });
    }
  }, { threshold: 0.5 });
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) statsObs.observe(statsSection);

  // 7. Testimonials carousel
  const slides = document.querySelectorAll('.testi-slide');
  const dotsContainer = document.getElementById('testiDots');
  let current = 0;
  let autoplay;

  if (dotsContainer) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      dot.addEventListener('click', () => { goTo(i); resetAuto(); });
      dotsContainer.appendChild(dot);
    });
  }

  const dots = () => document.querySelectorAll('.testi-dot');

  function goTo(idx) {
    slides[current].classList.remove('active');
    dots().forEach(d => d.classList.remove('active'));
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots()[current].classList.add('active');
  }

  function resetAuto() {
    clearInterval(autoplay);
    if (!CONFIG.prefersReducedMotion) autoplay = setInterval(() => goTo(current + 1), 5500);
  }

  document.getElementById('testiPrev').addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  document.getElementById('testiNext').addEventListener('click', () => { goTo(current + 1); resetAuto(); });
  // Pause autoplay on hover
  const testiCarousel = document.getElementById('testiCarousel');
  if (testiCarousel) {
    testiCarousel.addEventListener('mouseenter', () => clearInterval(autoplay));
    testiCarousel.addEventListener('mouseleave', resetAuto);
  }
  resetAuto();

  // 8. Route modal
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const modalContent = document.getElementById('modalContent');
  let lastFocused = null;

  const trapFocus = (e) => {
    if (!modalOverlay.classList.contains('open')) return;
    if (e.key !== 'Tab') return;
    const focusable = modalOverlay.querySelectorAll('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  const prefillRouteAndBook = (routeTitle) => {
    const sel = document.getElementById('bRoute');
    const match = Array.from(sel.options).find(o => o.value === routeTitle);
    if (match) sel.value = routeTitle;
    closeModal();
    setTimeout(() => {
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('bName').focus(), 600);
    }, 200);
  };

  document.querySelectorAll('.btn-explore').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const data = routeData[btn.dataset.id];
      if (!data) return;
      lastFocused = btn;
      modalContent.innerHTML = `
        <div class="modal-hero-img">
          <img src="${data.image}" alt="${data.title} — ${data.region}" />
          <div class="modal-hero-overlay"></div>
          <div class="modal-hero-info">
            <span>${data.region}</span>
            <h2>${data.title}</h2>
          </div>
        </div>
        <div class="modal-body">
          <div class="modal-meta-row">
            <div class="modal-meta-item"><i class="fas fa-road"></i><span>${data.distance}</span></div>
            <div class="modal-meta-item"><i class="fas fa-clock"></i><span>${data.duration}</span></div>
            <div class="modal-meta-item"><i class="fas fa-tachometer-alt"></i><span>${data.difficulty}</span></div>
            <div class="modal-meta-item"><i class="fas fa-tag"></i><span>From ${data.price}</span></div>
          </div>
          <p>${data.desc}</p>
          <div class="modal-highlights">
            ${data.highlights.map(h => `<span><i class="fas fa-check-circle"></i> ${h}</span>`).join('')}
          </div>
          <div class="modal-footer-btns">
            <button class="btn btn-accent" data-book-route="${data.title}"><i class="fas fa-paper-plane"></i> Book This Route</button>
            <a href="${CONFIG.whatsapp}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost"><i class="fab fa-whatsapp"></i> WhatsApp Us</a>
          </div>
        </div>`;
      modalOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      setTimeout(() => modalClose.focus(), 100);

      modalContent.querySelector('[data-book-route]').addEventListener('click', (ev) => {
        ev.preventDefault();
        prefillRouteAndBook(ev.currentTarget.dataset.bookRoute);
      });
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('open')) closeModal();
    trapFocus(e);
  });
  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  // 9. Booking form — validation + sessionStorage persistence
  const form = document.getElementById('bookingForm');
  const formFields = ['bName', 'bPhone', 'bRoute', 'bVehicle', 'bDate', 'bGroup', 'bMsg'];

  // Restore draft
  try {
    const saved = JSON.parse(sessionStorage.getItem(CONFIG.formStorageKey) || '{}');
    formFields.forEach(id => { if (saved[id] && document.getElementById(id)) document.getElementById(id).value = saved[id]; });
  } catch {}

  const saveDraft = () => {
    const data = {};
    formFields.forEach(id => { const el = document.getElementById(id); if (el) data[id] = el.value; });
    try { sessionStorage.setItem(CONFIG.formStorageKey, JSON.stringify(data)); } catch {}
  };
  formFields.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', saveDraft);
    if (el && el.tagName === 'SELECT') el.addEventListener('change', saveDraft);
  });

  const setErr = (id, msg) => {
    document.getElementById(id).textContent = msg;
    const field = document.getElementById(id.replace('Err', ''));
    if (field) field.classList.add('err');
  };
  const clrErr = id => {
    document.getElementById(id).textContent = '';
    const field = document.getElementById(id.replace('Err', ''));
    if (field) field.classList.remove('err');
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    let firstErr = null;
    const name = document.getElementById('bName').value.trim();
    const phone = document.getElementById('bPhone').value.trim();
    const route = document.getElementById('bRoute').value;
    const date = document.getElementById('bDate').value;

    if (!name || name.length < 2) { setErr('bNameErr', 'Please enter your name.'); valid = false; firstErr ||= 'bName'; } else clrErr('bNameErr');
    if (!phone || !/^[\d\s+\-()]{7,15}$/.test(phone)) { setErr('bPhoneErr', 'Enter a valid phone number.'); valid = false; firstErr ||= 'bPhone'; } else clrErr('bPhoneErr');
    if (!route) { setErr('bRouteErr', 'Please select a route.'); valid = false; firstErr ||= 'bRoute'; } else clrErr('bRouteErr');
    if (!date) { setErr('bDateErr', 'Please pick a start date.'); valid = false; firstErr ||= 'bDate'; } else {
      const d = new Date(date), today = new Date(); today.setHours(0, 0, 0, 0);
      if (d < today) { setErr('bDateErr', 'Date must be in the future.'); valid = false; firstErr ||= 'bDate'; } else clrErr('bDateErr');
    }
    if (!valid) {
      if (firstErr) document.getElementById(firstErr).focus();
      return;
    }

    const btn = document.getElementById('bSubmit');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
      document.getElementById('bSuccess').classList.add('show');
      form.reset();
      try { sessionStorage.removeItem(CONFIG.formStorageKey); } catch {}
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send My Trip Request';
        document.getElementById('bSuccess').classList.remove('show');
      }, 4000);
    }, 1400);
  });

  ['bName', 'bPhone', 'bRoute', 'bDate'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => { el.classList.remove('err'); const errEl = document.getElementById(id + 'Err'); if (errEl) errEl.textContent = ''; });
  });

  // 10. Set min date (fixed: previously off-by-one at month-end)
  const dateInput = document.getElementById('bDate');
  if (dateInput) {
    const t = new Date(); t.setDate(t.getDate() + 1);
    dateInput.min = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  }

  // 11. Newsletter
  const nlForm = document.getElementById('newsletterForm');
  if (nlForm) {
    nlForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = nlForm.querySelector('input').value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        nlForm.querySelector('input').style.borderColor = '#ef4444';
        return;
      }
      nlForm.style.display = 'none';
      document.getElementById('newsletterOk').style.display = 'block';
    });
  }

  console.log('%cROAM Roads 🛣️', 'color:#f48c06;font-size:18px;font-weight:bold;');
});
