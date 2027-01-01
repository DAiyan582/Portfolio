/* ==========================================================================
   ABOUT PAGE ENHANCEMENTS — STATS STRIP, TIMELINE & GROUPED TECH STACK
   ========================================================================== */
(function () {
  var STATS = [
    { value: '5+', title: 'Engineering & AI Projects', sub: 'DSAhub, SMISHING, EcoRoute, Cricket Sim & Agribot' },
    { value: '93.17%', title: 'ML Accuracy', sub: 'Hybrid 1D-CNN + TF-IDF SMS Phishing Defense' },
    { value: 'R² 0.9965', title: 'CO₂ Prediction Model', sub: 'Physics-aware EcoRoute routing for Dhaka' },
    { value: '4', title: 'PhotoCrowd Series', sub: 'Street, Highway, Macro & Portrait storytelling' }
  ];

  var TIMELINE = [
    {
      role: 'B.Sc. Honours in Engineering',
      date: '2023 – May 2027',
      org: 'United International University (UIU)',
      desc: 'Pursuing undergraduate honours while building full-stack web apps, Green Computing AI models, and IoT robotics.'
    },
    {
      role: 'UIU Photography Club',
      date: '2024 – Present',
      org: 'General Member · Visual Storytelling',
      desc: 'Collaborating on campus exhibitions, street documentation, and creative visual storytelling.'
    },
    {
      role: 'PhotoCrowd Contributor (Daiyan Studio)',
      date: 'Mar 2024 – Present',
      org: 'Global Photography Community',
      desc: 'Published documentary, highway motion, macro botanical, and portrait photography series recognized on PhotoCrowd.'
    },
    {
      role: 'Founder & General Secretary',
      date: '2019 – 2024',
      org: 'SRCC Math Club · SRCC Science Club',
      desc: 'Founded and led the math club, mentored peers in algorithmic thinking, and organized problem-solving workshops.'
    },
    {
      role: '2nd Prize — Math Olympiad',
      date: 'Award',
      org: 'SOS Hermann Gmeiner College Dhaka Science Fest',
      desc: 'Recognized for analytical problem-solving and mathematical reasoning in inter-college competition.'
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
      '</div>';

    aboutSec.appendChild(wrap);
  }

  function mountJourneyTimeline() {
    var expSec = document.querySelector('section[data-framer-name="Experience"]');
    if (!expSec || document.getElementById('dr-journey-section')) return;

    var div = document.createElement('div');
    div.id = 'dr-journey-section';
    div.className = 'dr-section-wrap';
    div.innerHTML =
      '<div class="dr-stats-label"><span class="dr-dot"></span><span>Milestones &amp; Leadership</span></div>' +
      '<h2 class="dr-sec-title">Discover My Journey</h2>' +
      '<p class="dr-sec-sub">Blending software engineering, AI/ML research, mathematical problem-solving, and visual storytelling from 2019 to 2027.</p>' +
      '<ul class="dr-timeline">' +
        TIMELINE.map(function (item) {
          return '<li class="dr-tl-item">' +
            '<span class="dr-tl-dot" aria-hidden="true"></span>' +
            '<div class="dr-tl-top">' +
              '<h3 class="dr-tl-role">' + item.role + '</h3>' +
              '<span class="dr-tl-date">' + item.date + '</span>' +
            '</div>' +
            '<div class="dr-tl-org">' + item.org + '</div>' +
            '<p class="dr-tl-desc">' + item.desc + '</p>' +
          '</li>';
        }).join('') +
      '</ul>';

    expSec.appendChild(div);
    expSec.classList.add('dr-upgraded');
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
