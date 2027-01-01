/* ==========================================================================
   FEATURED PROJECTS SHOWCASE — GITHUB README PROJECTS + PHOTOGRAPHY
   Exact "WHAT I CAN DO FOR YOU" editorial accordion + hover image popup.
   Displays ONLY the 5 projects from DAiyan582/DAiyan582 README.md plus
   the 4 photography series from the portfolio.
   ========================================================================== */
(function () {
  var GITHUB_USER = 'DAiyan582';
  var DATA_JSON = './assets/data/github-repos.json';
  var SECTION_ID = 'gh-projects-section';
  var POPUP_ID = 'ghp-hover-popup';

  var DEFAULT_DATA = {
    githubProjects: [
      {
        name: 'DSA_HUB',
        title: 'DSAhub — Dynamic DSA Practice Platform',
        description: 'A zero-dependency, client-side algorithmic learning platform featuring 30+ interactive challenges, multi-language sandbox execution (Piston API, 15+ languages), real-time code tools, and peer community discussion.',
        language: 'JavaScript',
        href: './projects/dsa-hub.html',
        html_url: 'https://github.com/DAiyan582/DSA_HUB',
        homepage: 'https://dsa-app-ten.vercel.app/',
        topics: ['Algorithms', 'Piston API', '15+ Languages', 'Client-Side'],
        image: './assets/images/dsa_hub_cover.png'
      },
      {
        name: 'Computer-Security',
        title: 'SMISHING Detector — Hybrid AI SMS Defense',
        description: 'A production-ready cybersecurity solution leveraging a dual-input hybrid deep learning architecture (1D-CNN + TF-IDF) to detect SMS phishing and spam across English and Bangla datasets with 93.17% accuracy, backed by a real-time Flask web detector and automated bulk batch analysis.',
        language: 'Python',
        href: './projects/smishing-detector.html',
        html_url: 'https://github.com/DAiyan582/Computer-Security',
        homepage: '',
        topics: ['1D-CNN', 'TF-IDF', 'Flask', '93.17% Accuracy'],
        image: './assets/images/spam_detection_cover.png'
      },
      {
        name: 'Green-Transport-Route-for-BD',
        title: 'EcoRoute — Green Transport Route for BD',
        description: 'AI-based urban route decision support system for Dhaka (27 landmarks / 37 road segments, with a San Francisco hill-gradient benchmark). Combines a Random Forest CO₂ model (R² = 0.9965, MAE = 1.89 g/km), safety risk scoring, multi-objective Pareto routing (Fastest, Greenest, Safest, Balanced), Leaflet.js maps, and Explainable AI (XAI) recommendations backed by Flask + Gunicorn.',
        language: 'Python / Flask',
        href: './projects/ecoroute.html',
        html_url: 'https://github.com/DAiyan582/Green-Transport-Route-for-BD',
        homepage: '',
        topics: ['CO₂ R² = 0.9965', 'Pareto Routing', 'Leaflet.js + Chart.js', 'Explainable AI'],
        image: './assets/images/ecoroute_cover.jpg'
      },
      {
        name: 'Cricket-Game',
        title: 'Cricket Match Simulator (C)',
        description: 'A high-fidelity console-based 50-over ODI cricket simulation engine with dynamic batting lineups, stochastic event distribution, real-time live match telemetry, and automated scorecard export.',
        language: 'C',
        href: './projects/cricket-simulator.html',
        html_url: 'https://github.com/DAiyan582/Cricket-Game',
        homepage: '',
        topics: ['50-Overs ODI', 'Simulation Engine', 'Telemetry', 'Scorecard Export'],
        image: './assets/images/cricket_simulator_cover.jpg'
      },
      {
        name: 'EEE-project',
        title: 'Smart Agribot — IoT Agriculture Rover',
        description: 'An autonomous Arduino Nano-driven agricultural field rover engineered to mechanize 4 fundamental farming operations — seed sowing, pesticide spraying, weed cutting, and field navigation — via wireless Bluetooth telemetry.',
        language: 'C++ / Arduino',
        href: './projects/smart-agribot.html',
        html_url: 'https://github.com/DAiyan582/EEE-project',
        homepage: '',
        topics: ['Arduino Nano', 'IoT', 'Robotics', 'Bluetooth'],
        image: './assets/images/smart_agribot_cover.jpg'
      }
    ],
    photography: [
      {
        title: 'A Egg Seller',
        description: 'A poignant documentary photography series capturing the resilience of everyday micro-entrepreneurs in the vibrant streets of Bangladesh — recognized in PhotoCrowd.',
        category: 'Street Photography',
        href: './projects/pantone-very-peri-poster-design.html',
        topics: ['Documentary', 'Monochrome', 'PhotoCrowd'],
        image: 'https://framerusercontent.com/images/i0iRRjKF80KDGCxtHWreGYRCsI.jpg?width=5184&height=3456'
      },
      {
        title: 'Rhythm of Life',
        description: 'A cinematic road exploration documenting highway motion, transient horizons, golden hour light transitions, and atmospheric lifestyle silhouettes in motion.',
        category: 'Highway Photography',
        href: './projects/intenza-brand-boutique-e-gift-card-design.html',
        topics: ['Motion Blur', 'Golden Hour', 'PhotoCrowd'],
        image: './assets/images/rythem_cover.jpg'
      },
      {
        title: 'Natures & Botanica',
        description: 'A macro visual study capturing delicate organic textures, petal veins, soft dew drops, and ephemeral bloom moments of Bangladeshi flora with velvety bokeh.',
        category: 'Macro & Fine Art',
        href: './projects/innovatetech-identity-rollout.html',
        topics: ['Macro Art', 'Botanical', 'Fine Art'],
        image: './assets/images/natures_cover.jpg'
      },
      {
        title: 'My Crush — Feline Portraiture',
        description: 'An endearing portrait study highlighting expressive feline curiosity, luminous iris reflections, and fine fur texture rendered with gentle ambient light.',
        category: 'Portraiture',
        href: './projects/vistahaven-stunning-real-estate-template.html',
        topics: ['Animal Portrait', 'Catchlight', 'Storytelling'],
        image: './assets/images/my_crush_cover.jpg'
      }
    ]
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function makeSvgCover(title, badge, accent, subtitle) {
    var safeTitle = escapeHtml(title.slice(0, 26));
    var safeBadge = escapeHtml((badge || 'PROJECT').toUpperCase());
    var safeSub = escapeHtml(subtitle || 'github.com/DAiyan582');
    var color = accent || '#d0ff71';
    var svg = '' +
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">' +
        '<defs>' +
          '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="#141418"/>' +
            '<stop offset="100%" stop-color="#22232b"/>' +
          '</linearGradient>' +
          '<radialGradient id="glow" cx="80%" cy="20%" r="60%">' +
            '<stop offset="0%" stop-color="' + color + '" stop-opacity="0.34"/>' +
            '<stop offset="100%" stop-color="' + color + '" stop-opacity="0"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<rect width="640" height="400" fill="url(#bg)"/>' +
        '<rect width="640" height="400" fill="url(#glow)"/>' +
        '<g stroke="rgba(255,255,255,0.06)" stroke-width="1">' +
          '<line x1="0" y1="80" x2="640" y2="80"/>' +
          '<line x1="0" y1="160" x2="640" y2="160"/>' +
          '<line x1="0" y1="240" x2="640" y2="240"/>' +
          '<line x1="0" y1="320" x2="640" y2="320"/>' +
          '<line x1="160" y1="0" x2="160" y2="400"/>' +
          '<line x1="320" y1="0" x2="320" y2="400"/>' +
          '<line x1="480" y1="0" x2="480" y2="400"/>' +
        '</g>' +
        '<rect x="44" y="46" rx="16" width="160" height="32" fill="rgba(255,255,255,0.08)" stroke="' + color + '" stroke-opacity="0.65"/>' +
        '<text x="124" y="67" font-family="Inter,Arial,sans-serif" font-size="13" font-weight="700" fill="' + color + '" text-anchor="middle">' + safeBadge + '</text>' +
        '<text x="44" y="216" font-family="Impact,Arial Narrow,sans-serif" font-size="48" font-weight="700" fill="#ffffff">' + safeTitle.toUpperCase() + '</text>' +
        '<rect x="44" y="244" width="110" height="5" rx="3" fill="' + color + '"/>' +
        '<text x="44" y="346" font-family="Inter,Arial,sans-serif" font-size="16" fill="#9ca3af">' + safeSub + '</text>' +
        '<circle cx="566" cy="336" r="22" fill="rgba(255,255,255,0.06)" stroke="' + color + '" stroke-width="2"/>' +
        '<path d="M558 336h16m0 0-6-6m6 6-6 6" stroke="' + color + '" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function resolveImage(item, fallbackAccent) {
    if (item.image) return item.image;
    if (/cricket/i.test(item.name || item.title)) {
      return makeSvgCover('Cricket Simulator', 'C / ODI Engine', '#00dfd8', '50-Overs Simulation · DAiyan582/Cricket-Game');
    }
    if (/agribot|eee/i.test(item.name || item.title)) {
      return makeSvgCover('Smart Agribot', 'IoT / Arduino', '#d0ff71', 'Autonomous Field Rover · DAiyan582/EEE-project');
    }
    return makeSvgCover(item.title || item.name, item.language || item.category, fallbackAccent || '#5e67e6');
  }

  function getOrCreatePopup() {
    var popup = document.getElementById(POPUP_ID);
    if (!popup) {
      popup = document.createElement('div');
      popup.id = POPUP_ID;
      popup.innerHTML =
        '<img src="" alt="Project preview">' +
        '<div class="ghp-popup-caption">' +
          '<span class="ghp-popup-title"></span>' +
          '<span class="ghp-popup-lang"></span>' +
        '</div>';
      document.body.appendChild(popup);
    }
    return popup;
  }

  function attachHoverPopup(container) {
    var popup = getOrCreatePopup();
    var img = popup.querySelector('img');
    var titleEl = popup.querySelector('.ghp-popup-title');
    var langEl = popup.querySelector('.ghp-popup-lang');

    var targetX = 0, targetY = 0;
    var curX = 0, curY = 0;
    var active = false;
    var rafId = null;

    function tick() {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      var tilt = Math.max(-4, Math.min(4, (targetX - curX) * 0.08));
      popup.style.transform = 'translate3d(' + curX.toFixed(1) + 'px,' + curY.toFixed(1) + 'px,0) rotate(' + tilt.toFixed(2) + 'deg) scale(' + (active ? 1 : 0.88) + ')';
      if (active || Math.abs(targetX - curX) > 0.5 || Math.abs(targetY - curY) > 0.5) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function positionFromEvent(e) {
      var w = 310, h = 230, gap = 22;
      var x = e.clientX + gap;
      var y = e.clientY - h / 2;
      if (x + w > window.innerWidth - 16) x = e.clientX - w - gap;
      if (y < 16) y = 16;
      if (y + h > window.innerHeight - 16) y = window.innerHeight - h - 16;
      targetX = x;
      targetY = y;
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    var items = container.querySelectorAll('.ghp-item');
    items.forEach(function (item) {
      item.addEventListener('mouseenter', function (e) {
        if (window.innerWidth <= 810) return;
        var preview = item.getAttribute('data-preview');
        var title = item.getAttribute('data-title');
        var lang = item.getAttribute('data-lang');
        if (preview && img.getAttribute('src') !== preview) img.setAttribute('src', preview);
        img.setAttribute('alt', title + ' preview');
        titleEl.textContent = title;
        langEl.textContent = lang;
        positionFromEvent(e);
        if (!active) { curX = targetX; curY = targetY; }
        active = true;
        popup.classList.add('is-visible');
      });

      item.addEventListener('mousemove', function (e) {
        if (!active) return;
        positionFromEvent(e);
      });

      item.addEventListener('mouseleave', function () {
        active = false;
        popup.classList.remove('is-visible');
      });
    });
  }

  function toSlug(item) {
    return String(item.name || item.title || 'project')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function buildListHtml(items, type) {
    var onProjects = isProjectsPage();
    return items.map(function (item, idx) {
      var slug = toSlug(item);
      var badge = type === 'github' ? (item.language || 'Code') : (item.category || 'Photography');
      var preview = resolveImage(item, type === 'github' ? '#d0ff71' : '#5e67e6');
      var tagsHtml = (item.topics || []).map(function (t) {
        return '<span class="ghp-tag">' + escapeHtml(t) + '</span>';
      }).join('');

      var actionsHtml = '';
      if (type === 'github') {
        if (item.href) {
          actionsHtml += '<a class="ghp-btn ghp-btn-primary" href="' + escapeHtml(item.href) + '">Project Details ↗</a>';
          actionsHtml += '<a class="ghp-btn ghp-btn-ghost" href="' + escapeHtml(item.html_url) + '" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>';
        } else {
          actionsHtml += '<a class="ghp-btn ghp-btn-primary" href="' + escapeHtml(item.html_url) + '" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>';
        }
        if (item.homepage) {
          actionsHtml += '<a class="ghp-btn ghp-btn-ghost" href="' + escapeHtml(item.homepage) + '" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>';
        }
      } else {
        actionsHtml += '<a class="ghp-btn ghp-btn-primary" href="' + escapeHtml(item.href) + '">View Series ↗</a>';
        actionsHtml += '<a class="ghp-btn ghp-btn-ghost" href="https://www.photocrowd.com/daiyanrahman/" target="_blank" rel="noopener noreferrer">PhotoCrowd ↗</a>';
      }

      // On Home: clicking any picture goes to projects.html#<slug>.
      // On Projects: clicking any picture goes to that exact project's html file in projects/.
      var thumbHref = onProjects ? (item.href || './projects.html') : ('./projects.html#' + slug);
      var thumbLabel = onProjects ? 'Open Project Page ↗' : 'View in Projects ↗';
      var openDefault = type === 'github' && idx === 0;
      return '' +
        '<li id="proj-' + escapeHtml(slug) + '" class="ghp-item' + (openDefault ? ' is-open' : '') + '" data-slug="' + escapeHtml(slug) + '" data-preview="' + escapeHtml(preview) + '" data-title="' + escapeHtml(item.title) + '" data-lang="' + escapeHtml(badge) + '">' +
          '<button class="ghp-trigger" type="button" aria-expanded="' + (openDefault ? 'true' : 'false') + '">' +
            '<span class="ghp-trigger-left">' +
              '<span class="ghp-index">' + (idx + 1) + '.</span>' +
              '<span class="ghp-name">' + escapeHtml(item.title) + '</span>' +
            '</span>' +
            '<span class="ghp-trigger-right">' +
              '<span class="ghp-lang-mini">' + escapeHtml(badge) + '</span>' +
              '<span class="ghp-chevron" aria-hidden="true">' +
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
              '</span>' +
            '</span>' +
          '</button>' +
          '<div class="ghp-panel">' +
            '<div class="ghp-panel-inner">' +
              '<div class="ghp-panel-content">' +
                '<div>' +
                  '<p class="ghp-desc">' + escapeHtml(item.description) + '</p>' +
                  (tagsHtml ? '<div class="ghp-tags">' + tagsHtml + '</div>' : '') +
                  '<div class="ghp-actions">' + actionsHtml + '</div>' +
                '</div>' +
                '<a class="ghp-inline-thumb" href="' + escapeHtml(thumbHref) + '" aria-label="' + escapeHtml(item.title + ' — ' + thumbLabel) + '">' +
                  '<img src="' + escapeHtml(preview) + '" alt="' + escapeHtml(item.title) + ' preview" loading="lazy">' +
                  '<span class="ghp-thumb-overlay">' + thumbLabel + '</span>' +
                '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</li>';
    }).join('');
  }

  function wireAccordions(listEl) {
    var triggers = listEl.querySelectorAll('.ghp-trigger');
    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.ghp-item');
        var isOpen = item.classList.contains('is-open');
        listEl.querySelectorAll('.ghp-item.is-open').forEach(function (openItem) {
          openItem.classList.remove('is-open');
          var t = openItem.querySelector('.ghp-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function render(data) {
    var section = document.getElementById(SECTION_ID);
    if (!section) return;

    var ghList = Array.isArray(data.githubProjects) ? data.githubProjects : DEFAULT_DATA.githubProjects;
    var photoList = Array.isArray(data.photography) ? data.photography : DEFAULT_DATA.photography;

    section.innerHTML = '' +
      '<div class="ghp-inner">' +
        '<div class="ghp-header">' +
          '<div class="ghp-heading-wrap">' +
            '<div class="ghp-eyebrow"><span class="ghp-dot"></span><span>From GitHub README.md</span></div>' +
            '<h2 class="ghp-title">Featured Projects</h2>' +
            '<p class="ghp-subtitle">My core software, AI, simulation, and IoT projects curated directly from my GitHub profile README — hover any row to preview a relatable snapshot, or click to expand.</p>' +
          '</div>' +
          '<a class="ghp-status-pill" href="https://github.com/' + GITHUB_USER + '" target="_blank" rel="noopener noreferrer">' +
            '<span class="ghp-dot"></span>' +
            '<span>' + ghList.length + ' Featured GitHub Projects</span>' +
          '</a>' +
        '</div>' +
        '<ul class="ghp-list" id="ghp-github-list">' + buildListHtml(ghList, 'github') + '</ul>' +

        '<div class="ghp-subgroup">' +
          '<div class="ghp-header">' +
            '<div class="ghp-heading-wrap">' +
              '<div class="ghp-eyebrow"><span class="ghp-dot"></span><span>Daiyan Studio</span></div>' +
              '<h2 class="ghp-title">Photography</h2>' +
              '<p class="ghp-subtitle">Documentary, highway motion, botanical macro, and portrait photography featured in my portfolio — hover any row to preview the shot.</p>' +
            '</div>' +
            '<a class="ghp-status-pill" href="https://www.photocrowd.com/daiyanrahman/" target="_blank" rel="noopener noreferrer">' +
              '<span class="ghp-dot"></span>' +
              '<span>' + photoList.length + ' Photo Series</span>' +
            '</a>' +
          '</div>' +
          '<ul class="ghp-list" id="ghp-photo-list">' + buildListHtml(photoList, 'photo') + '</ul>' +
        '</div>' +

        '<div class="ghp-footer-row">' +
          '<span class="ghp-hint">Hover any row on desktop for a live visual preview · Click to expand details</span>' +
          (isProjectsPage()
            ? '<a class="ghp-btn ghp-btn-ghost" href="./index.html">← Back to Home</a>'
            : '<a class="ghp-btn ghp-btn-ghost" href="./projects.html">Browse All Projects ↗</a>') +
        '</div>' +
      '</div>';

    section.querySelectorAll('.ghp-list').forEach(wireAccordions);

    // If arriving on projects.html#<slug>, open that exact project and scroll to it
    if (isProjectsPage() && location.hash) {
      var targetSlug = location.hash.replace(/^#(?:proj-)?/, '').toLowerCase();
      var matchItem = section.querySelector('.ghp-item[data-slug="' + targetSlug + '"]');
      if (matchItem) {
        var parentList = matchItem.closest('.ghp-list');
        if (parentList) {
          parentList.querySelectorAll('.ghp-item.is-open').forEach(function (openItem) {
            openItem.classList.remove('is-open');
            var btn = openItem.querySelector('.ghp-trigger');
            if (btn) btn.setAttribute('aria-expanded', 'false');
          });
        }
        matchItem.classList.add('is-open');
        var mBtn = matchItem.querySelector('.ghp-trigger');
        if (mBtn) mBtn.setAttribute('aria-expanded', 'true');
        setTimeout(function () {
          matchItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 80);
      }
    }

    // Force clean browser navigation for local page links inside Featured Projects
    // & Photography so Framer's SPA router can never hijack the click.
    section.querySelectorAll('a[href]').forEach(function (link) {
      if (link.getAttribute('target') === '_blank') return;
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        if (!href || href.indexOf('http') === 0 || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return;
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
        window.location.assign(href);
      }, true);
    });

    attachHoverPopup(section);
  }

  function isHomePage() {
    var path = (location.pathname || '/').replace(/\/+$/, '') || '/';
    return path === '/' || /\/index\.html$/i.test(path);
  }

  function isProjectsPage() {
    var path = (location.pathname || '/').replace(/\/+$/, '') || '/';
    return /\/projects(?:\.html)?$/i.test(path);
  }

  function isShowcasePage() {
    return isHomePage() || isProjectsPage();
  }

  function cleanupWhenNotHome() {
    document.querySelectorAll('section[data-framer-name="Project"].ghp-replaced').forEach(function (sec) {
      sec.classList.remove('ghp-replaced');
    });
    var existing = document.getElementById(SECTION_ID);
    if (existing) existing.remove();
    var popup = document.getElementById(POPUP_ID);
    if (popup) popup.classList.remove('is-visible');
  }

  function ensureSectionMounted() {
    if (!isShowcasePage()) {
      cleanupWhenNotHome();
      return false;
    }

    var projectSection = document.querySelector('section[data-framer-name="Project"]');
    var existing = document.getElementById(SECTION_ID);

    if (projectSection) {
      if (!existing) {
        existing = document.createElement('div');
        existing.id = SECTION_ID;
        existing.setAttribute('aria-label', 'Featured Projects and Photography');
        projectSection.appendChild(existing);
      } else if (existing.parentNode !== projectSection) {
        projectSection.appendChild(existing);
      }
      projectSection.classList.add('ghp-replaced');
      return true;
    }

    return false;
  }

  var cachedData = DEFAULT_DATA;
  var syncTimer = null;

  function syncShowcase() {
    if (!isShowcasePage()) {
      cleanupWhenNotHome();
      return;
    }
    var projectSection = document.querySelector('section[data-framer-name="Project"]');
    if (!projectSection) return;
    var existing = document.getElementById(SECTION_ID);
    if (!existing || existing.parentNode !== projectSection || !existing.querySelector('.ghp-list')) {
      ensureSectionMounted();
      render(cachedData);
    } else if (!projectSection.classList.contains('ghp-replaced')) {
      projectSection.classList.add('ghp-replaced');
    }
  }

  function scheduleSync() {
    if (syncTimer) return;
    syncTimer = setTimeout(function () {
      syncTimer = null;
      syncShowcase();
    }, 80);
  }

  function boot() {
    syncShowcase();

    fetch(DATA_JSON)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && (Array.isArray(data.githubProjects) || Array.isArray(data.photography))) {
          cachedData = data;
          if (isShowcasePage() && ensureSectionMounted()) {
            render(cachedData);
          }
        }
      })
      .catch(function () {});

    if (document.body) {
      new MutationObserver(scheduleSync).observe(document.body, {
        childList: true,
        subtree: true
      });
    }

    window.addEventListener('popstate', scheduleSync);
    document.addEventListener('click', function () {
      setTimeout(scheduleSync, 150);
    }, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
