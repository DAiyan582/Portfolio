/* ==========================================================================
   ABOUT PAGE ENHANCEMENTS — STATS STRIP, TIMELINE & GROUPED TECH STACK
   ========================================================================== */
(function () {
  var STATS = [
    { value: '5+', title: 'Engineering & AI Projects', sub: 'DSAhub, SMISHING, EcoRoute, Cricket & Agribot' },
    { value: '93.17%', title: 'ML Accuracy', sub: 'Hybrid 1D-CNN + TF-IDF SMS Phishing Defense' },
    { value: '0.9965', title: 'CO₂ Model R²', sub: 'Physics-aware EcoRoute routing for Dhaka' },
    { value: '4', title: 'PhotoCrowd Series', sub: 'Street, Highway, Macro & Portrait storytelling' }
  ];

  var TIMELINE = [
    {
      role: 'B.Sc. Honours in Engineering',
      date: '2023 – May 2027',
      org: 'United International University (UIU)',
      desc: 'Pursuing undergraduate honours while building full-stack web apps, Green Computing AI models, and IoT robotics.',
      certFile: '',
      certTag: 'Academic'
    },
    {
      role: 'PhotoCrowd Contributor & UIU Photography Club',
      date: '2024 – Present',
      org: 'Daiyan Studio · Global Photography Community',
      desc: 'Published documentary, highway motion, macro botanical, and portrait photography series recognized on PhotoCrowd.',
      certFile: './assets/images/natures_cover.jpg',
      certTag: 'Photography'
    },
    {
      role: 'Founder & General Secretary — SRCC Math Club',
      date: '2019 – 2024',
      org: 'SRCC Math Club · SRCC Science Club',
      desc: 'Founded and led the math club, mentored peers in algorithmic thinking, and organized problem-solving workshops.',
      certFile: '',
      certTag: 'Leadership'
    },
    {
      role: 'Caretutors Verified Educator Certificate',
      date: 'Certificate #294217',
      org: 'Caretutors',
      desc: 'Verified educator & academic mentor credential.',
      certFile: '',
      certHref: './assets/images/Copy%20of%20caretutors_certificate_294217.pdf',
      certLinkText: 'Open Certificate PDF ↗',
      certTag: 'Verified'
    },
    {
      role: 'Intro to Computer Science — Certificate of Completion',
      date: 'Code.org · Amazon',
      org: 'Code.org (Sponsored by Amazon)',
      desc: 'Completed the accelerated K-8 Intro to Computer Science course demonstrating foundational programming & CS concepts.',
      certFile: './assets/images/eyJuYW1lIjoiUy5NIERBSVlBTiBSQUhNQU4gTEFCQkFZQUsiLCJjb3Vyc2UiOiJhY2NlbGVyYXRlZCIsImRvbm9yIjoiQW1hem9uIn0=.jpg',
      certHref: './assets/images/eyJuYW1lIjoiUy5NIERBSVlBTiBSQUhNQU4gTEFCQkFZQUsiLCJjb3Vyc2UiOiJhY2NlbGVyYXRlZCIsImRvbm9yIjoiQW1hem9uIn0=.jpg',
      certLinkText: 'View Certificate ↗',
      certTag: 'CS Course'
    },
    {
      role: 'Scholastica International Mathematics Summit (SIMS)',
      date: '2020',
      org: 'Scholastica Math Club',
      desc: 'Certificate of Participation in the Scholastica International Mathematics Summit 2020.',
      certFile: './assets/images/IMG20220329085402_01.jpg',
      certHref: './assets/images/IMG20220329085402_01.jpg',
      certLinkText: 'View Certificate ↗',
      certTag: 'Summit 2020'
    },
    {
      role: '2nd Position — Mathematics Olympiad (Senior)',
      date: '23 Mar 2019',
      org: '13th SOS HGC Excelencia De Merito Carnival · SOS Hermann Gmeiner College Dhaka',
      desc: 'Secured 2nd Position in the Senior Mathematics Olympiad at SOS Hermann Gmeiner College Dhaka.',
      certFile: './assets/images/IMG20220329085352.jpg',
      certHref: './assets/images/IMG20220329085352.jpg',
      certLinkText: 'View Certificate ↗',
      certTag: '2nd Prize'
    }
  ];

  var STACK_GROUPS = [
    {
      title: 'Languages & AI',
      badge: 'Core Logic',
      badgeClass: 'dr-badge-lime',
      tools: [
        { name: 'Python', tag: 'AI / ML', desc: 'Powering 1D-CNN + TF-IDF (93.17% SMISHING) and Random Forest (R² 0.9965 EcoRoute) pipelines.' },
        { name: 'C / C++ & Arduino', tag: 'Systems & IoT', desc: '50-over ODI Cricket Simulator in C and autonomous Smart Agribot rover on Arduino Nano.' },
        { name: 'JavaScript', tag: 'Frontend', desc: 'Interactive client-side apps including DSAhub with multi-language Piston API execution.' }
      ]
    },
    {
      title: 'Web & Design',
      badge: 'Full-Stack UI',
      badgeClass: 'dr-badge-cyan',
      tools: [
        { name: 'Flask & REST APIs', tag: 'Backend', desc: 'Serving real-time ML inference and Pareto routing endpoints with Gunicorn.' },
        { name: 'Leaflet.js & Chart.js', tag: 'Data Viz', desc: 'Interactive Dhaka urban route mapping and multi-objective trade-off charts.' },
        { name: 'Figma & Framer', tag: 'UI / UX', desc: 'Clean wireframing, component systems, responsive layouts, and interactive prototypes.' }
      ]
    },
    {
      title: 'Photography & Docs',
      badge: 'Visual & Research',
      badgeClass: 'dr-badge-indigo',
      tools: [
        { name: 'PhotoCrowd & Daiyan Studio', tag: 'Photography', desc: 'Documentary street, golden-hour highway motion, botanical macro, and ambient portraiture.' },
        { name: 'GitHub (DAiyan582)', tag: 'Open Source', desc: 'Version control, documentation, and open-source engineering showcases.' },
        { name: 'Overleaf / LaTeX', tag: 'Research', desc: 'Writing structured IEEE SRS specifications, Green Computing papers, and technical reports.' }
      ]
    }
  ];

  function mountImpactStats() {
    var aboutSec = document.querySelector('section[data-framer-name="About"]');
    if (!aboutSec || document.getElementById('dr-impact-stats')) return;

    var wrap = document.createElement('div');
    wrap.id = 'dr-impact-stats';
    wrap.innerHTML =
      '<div class="dr-stats-label"><span class="dr-dot"></span><span>Impact at a Glance</span></div>' +
      '<div class="dr-stats-grid">' +
        STATS.map(function (s) {
          return '<div class="dr-stat-card">' +
            '<div class="dr-stat-value">' + s.value + '</div>' +
            '<div class="dr-stat-title">' + s.title + '</div>' +
            '<div class="dr-stat-sub">' + s.sub + '</div>' +
          '</div>';
        }).join('') +
      '</div>' +
      '<div class="dr-cta-strip">' +
        '<a class="dr-cta-btn dr-cta-primary" href="./projects.html">View Featured Projects ↗</a>' +
        '<a class="dr-cta-btn dr-cta-ghost" href="./projects.html#photography">Explore Photography ↗</a>' +
        '<a class="dr-cta-btn dr-cta-ghost" href="https://github.com/DAiyan582" target="_blank" rel="noopener noreferrer">GitHub Profile ↗</a>' +
      '</div>';

    aboutSec.appendChild(wrap);
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function makeCertificateSvg(item) {
    var title = esc(item.role.slice(0, 34));
    var org = esc(item.org.slice(0, 44));
    var date = esc(item.date);
    var tag = esc(item.certTag || 'Credential');
    var svg = '' +
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">' +
        '<defs>' +
          '<linearGradient id="cbg" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="#141418"/>' +
            '<stop offset="100%" stop-color="#1f2128"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect width="640" height="400" fill="url(#cbg)"/>' +
        '<rect x="18" y="18" width="604" height="364" rx="14" fill="none" stroke="#d0ff71" stroke-opacity="0.55" stroke-width="2"/>' +
        '<rect x="28" y="28" width="584" height="344" rx="10" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>' +
        '<text x="52" y="72" font-family="Inter,Arial,sans-serif" font-size="13" font-weight="700" fill="#d0ff71" letter-spacing="2">CERTIFICATE OF ACHIEVEMENT · ' + tag.toUpperCase() + '</text>' +
        '<text x="52" y="132" font-family="Inter,Arial,sans-serif" font-size="14" fill="#9ca3af">PRESENTED TO</text>' +
        '<text x="52" y="172" font-family="Impact,Arial Narrow,sans-serif" font-size="38" fill="#ffffff">DAIYAN RAHMAN</text>' +
        '<rect x="52" y="190" width="120" height="3" fill="#d0ff71"/>' +
        '<text x="52" y="238" font-family="Inter,Arial,sans-serif" font-size="22" font-weight="700" fill="#d0ff71">' + title + '</text>' +
        '<text x="52" y="272" font-family="Inter,Arial,sans-serif" font-size="15" fill="#d4d4d8">' + org + '</text>' +
        '<text x="52" y="336" font-family="Inter,Arial,sans-serif" font-size="13" fill="#9ca3af">ISSUED: ' + date + '</text>' +
        '<circle cx="546" cy="314" r="34" fill="rgba(208,255,113,0.12)" stroke="#d0ff71" stroke-width="2"/>' +
        '<path d="M534 314l8 8 16-16" fill="none" stroke="#d0ff71" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function attachCertificatePopup(container) {
    var popup = document.getElementById('dr-cert-popup');
    if (!popup) {
      popup = document.createElement('div');
      popup.id = 'dr-cert-popup';
      popup.innerHTML =
        '<img src="" alt="Certificate preview">' +
        '<div class="dr-cert-caption">' +
          '<span class="dr-cert-title"></span>' +
          '<span class="dr-cert-badge"></span>' +
        '</div>';
      document.body.appendChild(popup);
    }

    var img = popup.querySelector('img');
    var titleEl = popup.querySelector('.dr-cert-title');
    var badgeEl = popup.querySelector('.dr-cert-badge');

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
      var w = 320, h = 238, gap = 22;
      var x = e.clientX + gap;
      var y = e.clientY - h / 2;
      if (x + w > window.innerWidth - 16) x = e.clientX - w - gap;
      if (y < 16) y = 16;
      if (y + h > window.innerHeight - 16) y = window.innerHeight - h - 16;
      targetX = x;
      targetY = y;
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    container.querySelectorAll('.dr-tl-item').forEach(function (el) {
      el.addEventListener('mouseenter', function (e) {
        if (window.innerWidth <= 810) return;
        var certUrl = el.getAttribute('data-cert');
        var fallbackSvg = el.getAttribute('data-cert-fallback');
        var title = el.getAttribute('data-cert-title');
        var tag = el.getAttribute('data-cert-tag');

        img.onerror = function () {
          img.onerror = null;
          if (fallbackSvg) img.setAttribute('src', fallbackSvg);
        };
        img.setAttribute('src', certUrl || fallbackSvg);
        img.setAttribute('alt', title + ' certificate');
        titleEl.textContent = title;
        badgeEl.textContent = tag;

        positionFromEvent(e);
        if (!active) { curX = targetX; curY = targetY; }
        active = true;
        popup.classList.add('is-visible');
      });

      el.addEventListener('mousemove', function (e) {
        if (!active) return;
        positionFromEvent(e);
      });

      el.addEventListener('mouseleave', function () {
        active = false;
        popup.classList.remove('is-visible');
      });
    });
  }

  function mountJourneyTimeline() {
    var expSec = document.querySelector('section[data-framer-name="Experience"]');
    if (!expSec || document.getElementById('dr-journey-section')) return;

    var div = document.createElement('div');
    div.id = 'dr-journey-section';
    div.className = 'dr-section-wrap';
    div.innerHTML =
      '<div class="dr-stats-label"><span class="dr-dot"></span><span>Milestones &amp; Certificates (Hover to Preview)</span></div>' +
      '<h2 class="dr-sec-title">Discover My Journey</h2>' +
      '<p class="dr-sec-sub">Blending software engineering, AI/ML research, mathematical problem-solving, and visual storytelling from 2019 to 2027 — hover any milestone to view its certificate.</p>' +
      '<ul class="dr-timeline">' +
        TIMELINE.map(function (item) {
          var fallbackSvg = makeCertificateSvg(item);
          var certLink = item.certHref
            ? '<a class="dr-tl-cert-link" href="' + esc(item.certHref) + '" target="_blank" rel="noopener noreferrer">' + esc(item.certLinkText || 'View Certificate ↗') + '</a>'
            : '';
          return '<li class="dr-tl-item" data-cert="' + esc(item.certFile || '') + '" data-cert-fallback="' + esc(fallbackSvg) + '" data-cert-title="' + esc(item.role) + '" data-cert-tag="' + esc(item.certTag) + '">' +
            '<span class="dr-tl-dot" aria-hidden="true"></span>' +
            '<div class="dr-tl-top">' +
              '<h3 class="dr-tl-role">' + item.role + '</h3>' +
              '<span class="dr-tl-date">' + item.date + '</span>' +
            '</div>' +
            '<div class="dr-tl-org">' + item.org + '</div>' +
            '<p class="dr-tl-desc">' + item.desc + '</p>' +
            certLink +
          '</li>';
        }).join('') +
      '</ul>' +
      '<div class="dr-cta-strip">' +
        '<a class="dr-cta-btn dr-cta-primary" href="./projects.html">View Featured Projects ↗</a>' +
        '<a class="dr-cta-btn dr-cta-ghost" href="./projects.html#photography">Explore Photography ↗</a>' +
        '<a class="dr-cta-btn dr-cta-ghost" href="https://github.com/DAiyan582" target="_blank" rel="noopener noreferrer">GitHub Profile ↗</a>' +
      '</div>';

    expSec.appendChild(div);
    expSec.classList.add('dr-upgraded');
    attachCertificatePopup(div);
  }

  function mountTechStack() {
    var techSec = document.querySelector('section[data-framer-name="Tech Stack"]');
    if (!techSec || document.getElementById('dr-tech-section')) return;

    var div = document.createElement('div');
    div.id = 'dr-tech-section';
    div.className = 'dr-section-wrap';
    div.innerHTML =
      '<div class="dr-stats-label"><span class="dr-dot"></span><span>Tools &amp; Capabilities</span></div>' +
      '<h2 class="dr-sec-title">My Tech Stack</h2>' +
      '<p class="dr-sec-sub">I build with intention—combining Python, C/C++, and JavaScript for engineering &amp; AI, Figma and Framer for clean UI/UX, and PhotoCrowd for visual storytelling.</p>' +
      '<div class="dr-stack-groups">' +
        STACK_GROUPS.map(function (grp) {
          return '<div class="dr-stack-group">' +
            '<div class="dr-group-head">' +
              '<h3 class="dr-group-title">' + grp.title + '</h3>' +
              '<span class="dr-group-badge ' + grp.badgeClass + '">' + grp.badge + '</span>' +
            '</div>' +
            '<div class="dr-tool-list">' +
              grp.tools.map(function (t) {
                return '<div class="dr-tool-card">' +
                  '<div class="dr-tool-name"><span>' + t.name + '</span><span class="dr-tool-tag">' + t.tag + '</span></div>' +
                  '<p class="dr-tool-desc">' + t.desc + '</p>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>';
        }).join('') +
      '</div>';

    techSec.appendChild(div);
    techSec.classList.add('dr-upgraded');
  }

  function wireHeaderNav() {
    var toggleBtn = document.querySelector('.framer-180qzzk[data-framer-name="Toggle Button"]');
    if (!toggleBtn || document.getElementById('dr-nav-dropdown')) return;

    toggleBtn.style.cursor = 'pointer';
    var menu = document.createElement('div');
    menu.id = 'dr-nav-dropdown';
    menu.innerHTML =
      '<a href="./index.html">Home</a>' +
      '<a href="./about.html" class="is-active">About</a>' +
      '<a href="./projects.html">Projects</a>' +
      '<a href="#contact">Contact</a>';
    document.body.appendChild(menu);

    toggleBtn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      menu.classList.toggle('is-open');
    });

    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && !toggleBtn.contains(e.target)) {
        menu.classList.remove('is-open');
      }
    });

    menu.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('is-open');
      });
    });
  }

  function boot() {
    wireHeaderNav();
    mountImpactStats();
    mountJourneyTimeline();
    mountTechStack();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
