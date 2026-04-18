/* ==========================================================================
   ROAM — Road Trip & Self-Drive | script.js
========================================================================== */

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

  // 1. Scroll progress + navbar + scroll-top
  const scrollBar = document.getElementById('scrollBar');
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    scrollBar.style.width = scrolled + '%';
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
  });

  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // 2. Mobile menu
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    navLinks.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:absolute;top:100%;left:0;width:100%;background:rgba(10,10,10,0.97);padding:2rem;gap:1.5rem;';
  });

  // 3. Hero search dropdown
  const heroSearch = document.getElementById('heroSearch');
  const searchDropdown = document.getElementById('searchDropdown');
  if (heroSearch) {
    heroSearch.addEventListener('focus', () => searchDropdown.classList.add('active'));
    document.addEventListener('click', e => {
      if (!heroSearch.contains(e.target) && !searchDropdown.contains(e.target))
        searchDropdown.classList.remove('active');
    });
    document.querySelectorAll('.search-item').forEach(item => {
      item.addEventListener('click', () => {
        heroSearch.value = item.dataset.val;
        searchDropdown.classList.remove('active');
      });
    });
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
      ftabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      routeCards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
        if (show) setTimeout(() => card.classList.add('active'), 50);
        else card.classList.remove('active');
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
        const inc = target / (2000 / 16);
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
      const dot = document.createElement('div');
      dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('role', 'button');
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
    autoplay = setInterval(() => goTo(current + 1), 5000);
  }

  document.getElementById('testiPrev').addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  document.getElementById('testiNext').addEventListener('click', () => { goTo(current + 1); resetAuto(); });
  resetAuto();

  // 8. Route modal
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const modalContent = document.getElementById('modalContent');

  document.querySelectorAll('.btn-explore').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const data = routeData[btn.dataset.id];
      if (!data) return;
      modalContent.innerHTML = `
        <div class="modal-hero-img">
          <img src="${data.image}" alt="${data.title}" />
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
            <a href="#booking" class="btn btn-accent" onclick="document.getElementById('modalOverlay').classList.remove('open')"><i class="fas fa-paper-plane"></i> Book This Route</a>
            <a href="https://wa.me/919876543210" target="_blank" class="btn btn-ghost"><i class="fab fa-whatsapp"></i> WhatsApp Us</a>
          </div>
        </div>`;
      modalOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  function closeModal() { modalOverlay.classList.remove('open'); document.body.style.overflow = ''; }

  // 9. Booking form validation
  const form = document.getElementById('bookingForm');
  const setErr = (id, msg) => {
    document.getElementById(id).textContent = msg;
    const field = document.getElementById(id.replace('Err',''));
    if (field) field.classList.add('err');
  };
  const clrErr = id => {
    document.getElementById(id).textContent = '';
    const field = document.getElementById(id.replace('Err',''));
    if (field) field.classList.remove('err');
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    const name = document.getElementById('bName').value.trim();
    const phone = document.getElementById('bPhone').value.trim();
    const route = document.getElementById('bRoute').value;
    const date = document.getElementById('bDate').value;

    if (!name || name.length < 2) { setErr('bNameErr','Please enter your name.'); valid = false; } else clrErr('bNameErr');
    if (!phone || !/^[\d\s+\-()]{7,15}$/.test(phone)) { setErr('bPhoneErr','Enter a valid phone number.'); valid = false; } else clrErr('bPhoneErr');
    if (!route) { setErr('bRouteErr','Please select a route.'); valid = false; } else clrErr('bRouteErr');
    if (!date) { setErr('bDateErr','Please pick a start date.'); valid = false; } else {
      const d = new Date(date), today = new Date(); today.setHours(0,0,0,0);
      if (d < today) { setErr('bDateErr','Date must be in the future.'); valid = false; } else clrErr('bDateErr');
    }
    if (!valid) return;

    const btn = document.getElementById('bSubmit');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
      document.getElementById('bSuccess').classList.add('show');
      form.reset();
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send My Trip Request';
        document.getElementById('bSuccess').classList.remove('show');
      }, 4000);
    }, 1400);
  });

  ['bName','bPhone','bRoute','bDate'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => { el.classList.remove('err'); const errEl = document.getElementById(id+'Err'); if(errEl) errEl.textContent=''; });
  });

  // 10. Set min date
  const dateInput = document.getElementById('bDate');
  if (dateInput) {
    const t = new Date();
    dateInput.min = `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()+1).padStart(2,'0')}`;
  }

  // 11. Newsletter
  const nlForm = document.getElementById('newsletterForm');
  if (nlForm) {
    nlForm.addEventListener('submit', e => {
      e.preventDefault();
      nlForm.style.display = 'none';
      document.getElementById('newsletterOk').style.display = 'block';
    });
  }

  console.log('%cROAM Roads 🛣️', 'color:#f48c06;font-size:18px;font-weight:bold;');
});
