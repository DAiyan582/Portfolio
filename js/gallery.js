/* ==========================================================================
   DAIYAN RAHMAN PORTFOLIO — GALLERY, CASE STUDIES & LIGHTBOX
   ========================================================================== */

let allProjectsData = [];
let currentCarouselIndex = 0;
let currentProjectImages = [];

async function initGallery() {
  if (window.PORTFOLIO_PROJECTS_DATA && window.PORTFOLIO_PROJECTS_DATA.length > 0) {
    allProjectsData = window.PORTFOLIO_PROJECTS_DATA;
    renderProjects('all');
    renderPhotographyGrid();
    setupFilters();
    setupModalEvents();
    return;
  }

  try {
    const res = await fetch('assets/data/projects.json');
    allProjectsData = await res.json();
    renderProjects('all');
    renderPhotographyGrid();
    setupFilters();
    setupModalEvents();
  } catch (err) {
    console.error('Failed to load projects data:', err);
  }
}

// Render Featured Projects
function renderProjects(filter) {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  const filtered = filter === 'all'
    ? allProjectsData
    : allProjectsData.filter(p => p.category.toLowerCase() === filter.toLowerCase());

  container.innerHTML = filtered.map(p => `
    <article class="project-card" data-id="${p.id}" tabindex="0">
      <div class="project-thumbnail">
        <img src="${p.coverImage}" alt="${p.title}" loading="lazy">
        <span class="project-category-badge">${p.categoryLabel}</span>
        <span class="project-year-badge">${p.year}</span>
        <div class="project-overlay">
          <button class="btn-primary" style="padding:8px 16px;font-size:0.85rem;" onclick="openCaseStudy('${p.id}')">
            <i class="ph ph-magnifying-glass-plus"></i> View Case Study
          </button>
        </div>
      </div>
      <div class="project-content">
        <h3 class="project-title" onclick="openCaseStudy('${p.id}')" style="cursor:pointer;">
          ${p.title}
          <i class="ph ph-arrow-up-right"></i>
        </h3>
        <p class="project-desc">${p.shortDescription}</p>
        <div class="project-tags">
          ${p.tags.slice(0, 4).map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
      </div>
    </article>
  `).join('');

  // Add click listener for whole cards
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const id = card.getAttribute('data-id');
      openCaseStudy(id);
    });
  });
}

// Render Photography Showcase Masonry
function renderPhotographyGrid() {
  const container = document.getElementById('photo-grid');
  if (!container) return;

  const photoProjects = allProjectsData.filter(p => p.category === 'Photography');

  // Flatten images from photo projects
  const photos = [];
  photoProjects.forEach(p => {
    p.images.forEach((imgUrl, idx) => {
      photos.push({
        title: p.title,
        client: p.client,
        year: p.year,
        img: imgUrl,
        isSpan: idx === 0 && (p.id === 'a-egg-seller' || p.id === 'rythem-of-life')
      });
    });
  });

  container.innerHTML = photos.slice(0, 8).map((ph, idx) => `
    <div class="photo-item ${ph.isSpan ? 'span-2' : ''}" onclick="openLightbox('${ph.img}', '${ph.title} — ${ph.client}')">
      <img src="${ph.img}" alt="${ph.title}" loading="lazy">
      <div class="photo-info-overlay">
        <h4 class="photo-title">${ph.title}</h4>
        <p class="photo-meta">${ph.client} • ${ph.year}</p>
      </div>
    </div>
  `).join('');
}

// Filter Tabs Setup
function setupFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      renderProjects(filter);
    });
  });
}

// Open Case Study Modal
function openCaseStudy(projectId) {
  const project = allProjectsData.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('case-study-modal');
  const modalBody = document.getElementById('case-study-content');
  if (!modal || !modalBody) return;

  currentProjectImages = project.images && project.images.length > 0 ? project.images : [project.coverImage];
  currentCarouselIndex = 0;

  modalBody.innerHTML = `
    <!-- Image Carousel -->
    <div class="carousel-wrapper">
      ${currentProjectImages.map((src, i) => `
        <div class="carousel-slide ${i === 0 ? 'active' : ''}">
          <img src="${src}" alt="${project.title} slide ${i + 1}">
        </div>
      `).join('')}
      ${currentProjectImages.length > 1 ? `
        <button class="carousel-btn carousel-prev" onclick="prevCarouselSlide()"><i class="ph ph-caret-left"></i></button>
        <button class="carousel-btn carousel-next" onclick="nextCarouselSlide()"><i class="ph ph-caret-right"></i></button>
      ` : ''}
    </div>

    <!-- Details Header -->
    <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:14px;margin-bottom:20px;">
      <div>
        <span class="lab-badge">${project.categoryLabel}</span>
        <h2 style="font-family:var(--font-heading);font-size:2rem;margin-top:8px;">${project.title}</h2>
      </div>
      <div style="display:flex;gap:10px;">
        ${project.id === 'uiu-bus-tracker' ? `<a href="#labs" onclick="closeModal(); document.querySelector('[data-target=\\'lab-bus\\']').click();" class="btn-primary" style="padding:8px 16px;font-size:0.85rem;"><i class="ph ph-lightning"></i> Try Live Radar</a>` : ''}
        ${project.id === 'spam-message-detection' ? `<a href="#labs" onclick="closeModal(); document.querySelector('[data-target=\\'lab-spam\\']').click();" class="btn-primary" style="padding:8px 16px;font-size:0.85rem;"><i class="ph ph-lightning"></i> Test ML Sandbox</a>` : ''}
        ${project.id === 'dsa-hub' ? `<a href="#labs" onclick="closeModal(); document.querySelector('[data-target=\\'lab-dsa\\']').click();" class="btn-primary" style="padding:8px 16px;font-size:0.85rem;"><i class="ph ph-lightning"></i> Run Code Visualizer</a>` : ''}
      </div>
    </div>

    <!-- Meta Info Grid -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(130px, 1fr));gap:14px;padding:16px;background:var(--bg-tertiary);border-radius:var(--radius-md);margin-bottom:28px;">
      <div>
        <span style="font-size:0.75rem;color:var(--text-muted);display:block;">YEAR</span>
        <strong style="color:var(--text-primary);font-size:0.95rem;">${project.year}</strong>
      </div>
      <div>
        <span style="font-size:0.75rem;color:var(--text-muted);display:block;">ROLE</span>
        <strong style="color:var(--text-primary);font-size:0.95rem;">${project.role || 'Creator'}</strong>
      </div>
      <div>
        <span style="font-size:0.75rem;color:var(--text-muted);display:block;">DURATION</span>
        <strong style="color:var(--text-primary);font-size:0.95rem;">${project.duration || 'N/A'}</strong>
      </div>
      <div>
        <span style="font-size:0.75rem;color:var(--text-muted);display:block;">CLIENT / AUDIENCE</span>
        <strong style="color:var(--text-primary);font-size:0.95rem;">${project.client || 'General'}</strong>
      </div>
    </div>

    <!-- Problem & Solution Breakdown -->
    <div style="display:flex;flex-direction:column;gap:20px;line-height:1.7;">
      <div>
        <h4 style="color:var(--accent-rose);margin-bottom:6px;display:flex;align-items:center;gap:8px;">
          <i class="ph ph-warning-circle"></i> Problem Statement
        </h4>
        <p style="color:var(--text-secondary);font-size:0.95rem;">${project.problem}</p>
      </div>

      <div>
        <h4 style="color:var(--accent-emerald);margin-bottom:6px;display:flex;align-items:center;gap:8px;">
          <i class="ph ph-check-circle"></i> Architectural Solution
        </h4>
        <p style="color:var(--text-secondary);font-size:0.95rem;">${project.solution}</p>
      </div>

      ${project.challenge ? `
      <div>
        <h4 style="color:var(--accent-amber);margin-bottom:6px;display:flex;align-items:center;gap:8px;">
          <i class="ph ph-flag"></i> Core Technical Challenge
        </h4>
        <p style="color:var(--text-secondary);font-size:0.95rem;">${project.challenge}</p>
      </div>` : ''}

      <div>
        <h4 style="color:var(--accent-cyan);margin-bottom:6px;display:flex;align-items:center;gap:8px;">
          <i class="ph ph-sparkle"></i> Key Impact & Summary
        </h4>
        <p style="color:var(--text-secondary);font-size:0.95rem;">${project.summary}</p>
      </div>

      <div style="margin-top:10px;">
        <h4 style="font-size:0.9rem;color:var(--text-muted);margin-bottom:10px;">TECHNOLOGIES & TOOLS USED</h4>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${project.tags.map(t => `<span class="tech-tag" style="background:var(--bg-tertiary);color:var(--accent-cyan);border-color:var(--border-medium);font-size:0.8rem;padding:6px 12px;">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function nextCarouselSlide() {
  if (currentProjectImages.length <= 1) return;
  currentCarouselIndex = (currentCarouselIndex + 1) % currentProjectImages.length;
  updateCarouselDOM();
}

function prevCarouselSlide() {
  if (currentProjectImages.length <= 1) return;
  currentCarouselIndex = (currentCarouselIndex - 1 + currentProjectImages.length) % currentProjectImages.length;
  updateCarouselDOM();
}

function updateCarouselDOM() {
  const slides = document.querySelectorAll('.carousel-slide');
  slides.forEach((s, idx) => {
    s.classList.toggle('active', idx === currentCarouselIndex);
  });
}

function closeModal() {
  const modal = document.getElementById('case-study-modal');
  if (modal) modal.classList.remove('active');
  const lbModal = document.getElementById('lightbox-modal');
  if (lbModal) lbModal.classList.remove('active');
  document.body.style.overflow = '';
}

// Lightbox for Fullscreen Photos
function openLightbox(imgUrl, caption) {
  const lb = document.getElementById('lightbox-modal');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-caption');

  if (lb && lbImg) {
    lbImg.src = imgUrl;
    if (lbCap) lbCap.textContent = caption || '';
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function setupModalEvents() {
  const modal = document.getElementById('case-study-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  const lb = document.getElementById('lightbox-modal');
  if (lb) {
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') nextCarouselSlide();
    if (e.key === 'ArrowLeft') prevCarouselSlide();
  });
}

document.addEventListener('DOMContentLoaded', initGallery);
