// scripts.js
document.addEventListener('DOMContentLoaded', () => {
  // === EDIT THIS SECTION WITH YOUR REAL PROJECTS ===
  const projects = [
    {
      title: "Electronics E-commerce Store (Salla)",
      subtitle: "E-commerce – Saudi Arabia",
      thumb: "https://via.placeholder.com/800x600/4285F4/ffffff?text=Electronics+Store",
      problem: "Extremely low organic traffic, zero presence on page 1 for any competitive keyword.",
      actions: [
        "Researched 1,200+ profitable keywords",
        "Complete site restructure (Silo architecture)",
        "Optimized every product page (meta, schema, unique content)",
        "Fixed crawl errors & improved Core Web Vitals",
        "Monthly high-authority backlink campaign",
        "Speed optimization: Mobile score from 32 → 94"
      ],
      results: "483% organic traffic growth in 8 months<br>650+ keywords in top 3 positions<br>Monthly revenue from SAR 27K → SAR 180K+",
      screenshots: [
        "https://via.placeholder.com/900x500/34A853/ffffff?text=Search+Console+-+Before+vs+After",
        "https://via.placeholder.com/900x500/EA4335/ffffff?text=Analytics+-+483%25+Growth",
        "https://via.placeholder.com/900x500/4285F4/ffffff?text=Top+Keyword+Rankings"
      ]
    },
    {
      title: "Beauty Clinic – Riyadh",
      subtitle: "Local SEO & Google Maps",
      thumb: "https://via.placeholder.com/800x600/EA4335/ffffff?text=Beauty+Clinic",
      problem: "No local visibility, very few reviews on Google Maps.",
      actions: [
        "Full Google Business Profile optimization",
        "On-page SEO for high-intent local keywords",
        "Collected 140+ five-star reviews in 4 months",
        "Created location-specific service pages",
        "Built 200+ local citations"
      ],
      results: "#1 on Google Maps for 28+ local keywords<br>Monthly calls from 42 → 380+<br>Appointments fully booked every week",
      screenshots: [
        "https://via.placeholder.com/900x500/9C27B0/ffffff?text=Google+Maps+Rankings",
        "https://via.placeholder.com/900x500/FF9900/ffffff?text=Call+Tracking+Growth"
      ]
    },
    {
      title: "Construction Company – Egypt",
      subtitle: "B2B SEO",
      thumb: "https://via.placeholder.com/800x600/222222/ffffff?text=Construction",
      problem: "Old website, slow speed, almost invisible on Google.",
      actions: [
        "Complete website redesign with SEO structure",
        "Optimized 45 main service pages",
        "Published 60 high-quality blog posts",
        "Long-term authority backlink strategy",
        "Technical fixes & speed improvements"
      ],
      results: "Organic visitors: 800 → 28,000 per month<br>180+ competitive keywords on page 1<br>340% increase in quote requests",
      screenshots: [
        "https://via.placeholder.com/900x500/4285F4/ffffff?text=Traffic+Growth+Graph",
        "https://via.placeholder.com/900x500/34A853/ffffff?text=Keyword+Rankings"
      ]
    }
    // Add more projects here following the same format
  ];

  const grid = document.getElementById('projectsGrid');

  // Create thumbnails
  projects.forEach((proj, i) => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.dataset.index = i;
    card.innerHTML = `
      <img src="${proj.thumb}" alt="${proj.title}" class="project-thumb" loading="lazy">
      <div class="project-info">
        <h3>${proj.title}</h3>
        <p>${proj.subtitle}</p>
      </div>
    `;
    grid.appendChild(card);
  });

  // Modal logic
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modalBody');
  const closeBtn = document.querySelector('.modal-close');
  const overlay = document.querySelector('.modal-overlay');

  function openModal(idx) {
    const p = projects[idx];
    modalBody.innerHTML = `
      <h2 id="modalTitle">${p.title}</h2>
      <div class="modal-section">
        <h3>Client Challenge</h3>
        <p>${p.problem}</p>
      </div>
      <div class="modal-section">
        <h3>What I Did</h3>
        <ul>${p.actions.map(a => `<li>${a}</li>`).join('')}</ul>
      </div>
      <div class="modal-section">
        <h3>Results Achieved</h3>
        <p style="font-size:1.5rem;line-height:2;">${p.results}</p>
      </div>
      <div class="modal-section">
        <h3>Screenshots & Proof</h3>
        <div class="screenshots">
          ${p.screenshots.map(src => `<img src="${src}" alt="Project results screenshot" loading="lazy">`).join('')}
        </div>
        <p style="margin-top:1.5rem;color:#666;">
          ← Replace the placeholder images above with your real Search Console / Analytics / Ranking screenshots
        </p>
      </div>
    `;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.querySelector('.modal-content').focus();
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Events
  grid.addEventListener('click', e => {
    const card = e.target.closest('.project-card');
    if (card) openModal(card.dataset.index);
  });

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  // Focus trap inside modal
  modal.addEventListener('keydown', e => {
    if (e.key === 'Tab') {
      const focusable = modal.querySelectorAll('button, [href], input, textarea');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    }
  });
});