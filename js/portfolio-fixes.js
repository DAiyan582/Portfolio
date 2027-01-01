/* ==========================================================================
   DAIYAN RAHMAN PORTFOLIO — RUNTIME PATCHES & CONTACT FORM HANDLER
   Keeps Framer-hydrated pages clean: fixes links, footer text, dead routes,
   and provides a smooth client-side contact form confirmation + toast UI.
   ========================================================================== */
(function () {
  var PHONE_DISPLAY = '+880 1752122222';
  var PHONE_HREF = 'tel:+8801752122222';
  var EMAIL = 'daiyanrahman900@gmail.com';
  var EMAIL_HREF = 'mailto:' + EMAIL;
  var CURRENT_YEAR = new Date().getFullYear();
  var IS_HTTP = location.protocol === 'http:' || location.protocol === 'https:';

  // Normalize *.html URLs immediately on http/https so Framer's SPA router
  // recognizes /projects, /about, and / instead of redirecting back to Home.
  if (IS_HTTP && /\.html$/i.test(location.pathname)) {
    var cleanPath = location.pathname.replace(/\/index\.html$/i, '/').replace(/\.html$/i, '') || '/';
    try {
      history.replaceState(null, '', cleanPath + location.search + location.hash);
    } catch (e) {}
  }

  // Ensure the new Featured Projects showcase assets stay loaded if a user
  // started on /projects or /about and navigated to / via Framer's SPA router.
  function ensureHomeShowcaseLoaded() {
    if (!IS_HTTP) return;
    var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
    if (p !== '/' && !/\/index\.html$/i.test(p)) return;

    if (!document.querySelector('link[href*="github-projects.css"]')) {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = '/css/github-projects.css?v=2';
      document.head.appendChild(link);
    }
    if (!document.querySelector('script[src*="github-projects.js"]')) {
      var script = document.createElement('script');
      script.src = '/js/github-projects.js?v=2';
      script.defer = true;
      document.body.appendChild(script);
    }
  }

  var SOCIAL_MAP = {
    'https://www.instagram.com/': 'https://www.instagram.com/d_cikada3301/?__pwa=1',
    'https://www.behance.net/': 'https://github.com/DAiyan582',
    'https://dribbble.com/': 'https://www.photocrowd.com/daiyanrahman/'
  };

  function showToast(message) {
    var existing = document.getElementById('dr-portfolio-toast');
    if (existing) existing.remove();

    var toast = document.createElement('div');
    toast.id = 'dr-portfolio-toast';
    toast.textContent = message;
    toast.style.cssText = [
      'position:fixed',
      'bottom:24px',
      'right:24px',
      'z-index:2147483000',
      'padding:12px 18px',
      'border-radius:12px',
      'background:rgba(20,20,24,0.95)',
      'color:#ffffff',
      'border:1px solid rgba(208,255,113,0.45)',
      'box-shadow:0 12px 32px rgba(0,0,0,0.4)',
      'font-family:Inter,system-ui,-apple-system,sans-serif',
      'font-size:13px',
      'font-weight:500',
      'backdrop-filter:blur(10px)',
      'transition:opacity 0.25s ease, transform 0.25s ease'
    ].join(';');
    document.body.appendChild(toast);

    setTimeout(function () {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(function () { toast.remove(); }, 280);
    }, 3500);
  }

  function applyDomPatches() {
    // 1. Fix phone, email, Gmail inbox, 404, and social links
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var href = a.getAttribute('href') || '';

      if (href.indexOf('tel:+1') === 0 || href === 'https://+880 1752122222') {
        a.setAttribute('href', PHONE_HREF);
        if (a.textContent.trim() === '+80 1752122222') {
          a.textContent = PHONE_DISPLAY;
        }
      } else if (href === 'mailto:designer@example.com' || href.indexOf('mail.google.com/mail/u/0/') !== -1) {
        a.setAttribute('href', EMAIL_HREF);
        a.removeAttribute('target');
      } else if (href === './404#hero' || href === '/404#hero') {
        a.setAttribute('href', IS_HTTP ? '/projects' : './projects.html');
      } else if (SOCIAL_MAP[href]) {
        a.setAttribute('href', SOCIAL_MAP[href]);
        a.setAttribute('rel', 'noopener noreferrer');
      } else if (IS_HTTP && /^\.\.?\/(about|projects)(\/[a-z0-9-]+)?\.html(#.*)?$/i.test(href)) {
        // On http/https (localhost server.js & Vercel cleanUrls), keep clean URLs
        // so Framer's SPA router never treats *.html as an unknown route.
        a.setAttribute('href', href.replace(/^\.\.?\/((?:about|projects)(?:\/[a-z0-9-]+)?)\.html(#.*)?$/i, '/$1$2'));
      } else if (!IS_HTTP && /^\.\.?\/(about|projects)(\/[a-z0-9-]+)?(#.*)?$/i.test(href)) {
        a.setAttribute('href', href.replace(/^(\.\.?\/(?:about|projects)(?:\/[a-z0-9-]+)?)(#.*)?$/i, '$1.html$2'));
      }
    }

    // 2. Fix footer leftovers
    var paragraphs = document.querySelectorAll('footer p');
    for (var j = 0; j < paragraphs.length; j++) {
      var p = paragraphs[j];
      var txt = (p.textContent || '').trim();
      if (txt === 'Created by') {
        p.textContent = 'Created by Daiyan Rahman';
      } else if (/©\s*Copyright\s+2025\./i.test(txt)) {
        p.textContent = txt.replace(/2025/, String(CURRENT_YEAR));
      } else if (txt === '+80 1752122222') {
        p.textContent = PHONE_DISPLAY;
      }
    }

    // 3. Remove any Framer editorbar iframe if injected at runtime
    var editorBar = document.getElementById('__framer-editorbar');
    if (editorBar) editorBar.remove();
  }

  function wireContactForms() {
    document.addEventListener('submit', function (e) {
      var form = e.target;
      if (!form || form.tagName !== 'FORM') return;

      e.preventDefault();

      var inputs = form.querySelectorAll('input, textarea, select');
      var parts = [];
      for (var i = 0; i < inputs.length; i++) {
        var el = inputs[i];
        var val = (el.value || '').trim();
        var label = el.getAttribute('name') || el.getAttribute('placeholder') || el.type || 'Field';
        if (val) parts.push(label + ': ' + val);
      }

      if (parts.length === 0) {
        showToast('Please fill out the form before sending.');
        return;
      }

      var subject = encodeURIComponent('Portfolio Inquiry — Daiyan Rahman');
      var body = encodeURIComponent(parts.join('\n'));
      showToast('Message ready! Opening your email client to send to ' + EMAIL + '.');

      setTimeout(function () {
        window.location.href = EMAIL_HREF + '?subject=' + subject + '&body=' + body;
      }, 450);

      form.reset();
    }, true);
  }

  var patchTimer = null;
  function schedulePatch() {
    if (patchTimer) return;
    patchTimer = setTimeout(function () {
      patchTimer = null;
      applyDomPatches();
    }, 60);
  }

  function init() {
    applyDomPatches();
    ensureHomeShowcaseLoaded();
    wireContactForms();
    if (document.body) {
      new MutationObserver(schedulePatch).observe(document.body, {
        childList: true,
        subtree: true
      });
    }
    window.addEventListener('popstate', ensureHomeShowcaseLoaded);
    document.addEventListener('click', function () {
      setTimeout(ensureHomeShowcaseLoaded, 120);
    }, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
