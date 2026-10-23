/* ==========================================================================
   DAIYAN RAHMAN PORTFOLIO — COMMAND PALETTE & INTERACTIVE TERMINAL
   ========================================================================== */

const CommandPalette = (() => {
  const commands = [
    { title: 'Go to Interactive Labs', tag: 'Navigation', icon: 'ph-flask', action: () => scrollToSection('labs') },
    { title: 'Launch UIU Bus Tracker Radar', tag: 'Simulator', icon: 'ph-bus', action: () => { scrollToSection('labs'); document.querySelector('[data-target="lab-bus"]')?.click(); } },
    { title: 'Launch ML Spam Detection Sandbox', tag: 'AI Sandbox', icon: 'ph-robot', action: () => { scrollToSection('labs'); document.querySelector('[data-target="lab-spam"]')?.click(); } },
    { title: 'Launch DSA-Hub Code Visualizer', tag: 'Algorithms', icon: 'ph-code', action: () => { scrollToSection('labs'); document.querySelector('[data-target="lab-dsa"]')?.click(); } },
    { title: 'Explore Featured Projects', tag: 'Portfolio', icon: 'ph-folder-simple', action: () => scrollToSection('projects') },
    { title: 'View Photography & Arts', tag: 'Gallery', icon: 'ph-camera', action: () => scrollToSection('photography') },
    { title: 'Technical Stack & Skills Matrix', tag: 'Expertise', icon: 'ph-cpu', action: () => scrollToSection('skills') },
    { title: 'Get In Touch / Contact Daiyan', tag: 'Contact', icon: 'ph-envelope', action: () => scrollToSection('contact') },
    { title: 'Toggle Theme (Dark / Light)', tag: 'Appearance', icon: 'ph-sun-dim', action: () => window.toggleTheme && window.toggleTheme() },
    { title: 'Toggle Sound Effects (SFX)', tag: 'Audio', icon: 'ph-speaker-high', action: () => window.toggleSound && window.toggleSound() },
    { title: 'Download Resume / CV', tag: 'Document', icon: 'ph-file-pdf', action: () => window.downloadResume && window.downloadResume() },
    { title: 'Copy Email to Clipboard', tag: 'Quick Action', icon: 'ph-copy', action: () => window.copyEmail && window.copyEmail() },
    { title: 'Trigger Matrix Digital Rain Mode', tag: 'Easter Egg', icon: 'ph-terminal', action: () => startMatrixRain() }
  ];

  let selectedIdx = 0;
  let filteredCommands = [...commands];

  function init() {
    const backdrop = document.getElementById('cmd-palette-backdrop');
    const input = document.getElementById('cmd-input');
    const openBtns = document.querySelectorAll('.open-cmd-btn');

    openBtns.forEach(btn => {
      btn.addEventListener('click', openPalette);
    });

    if (input) {
      input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        filteredCommands = commands.filter(c =>
          c.title.toLowerCase().includes(query) || c.tag.toLowerCase().includes(query)
        );
        selectedIdx = 0;
        renderResults();
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          selectedIdx = (selectedIdx + 1) % filteredCommands.length;
          renderResults();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          selectedIdx = (selectedIdx - 1 + filteredCommands.length) % filteredCommands.length;
          renderResults();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          if (filteredCommands[selectedIdx]) {
            executeCommand(filteredCommands[selectedIdx]);
          }
        } else if (e.key === 'Escape') {
          closePalette();
        }
      });
    }

    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closePalette();
      });
    }

    // Global Key Listener for Cmd+K / Ctrl+K
    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        togglePalette();
      }
    });

    renderResults();
  }

  function openPalette() {
    const backdrop = document.getElementById('cmd-palette-backdrop');
    const input = document.getElementById('cmd-input');
    if (backdrop && input) {
      backdrop.classList.add('active');
      input.value = '';
      filteredCommands = [...commands];
      selectedIdx = 0;
      renderResults();
      setTimeout(() => input.focus(), 50);
    }
  }

  function closePalette() {
    const backdrop = document.getElementById('cmd-palette-backdrop');
    if (backdrop) backdrop.classList.remove('active');
  }

  function togglePalette() {
    const backdrop = document.getElementById('cmd-palette-backdrop');
    if (backdrop && backdrop.classList.contains('active')) {
      closePalette();
    } else {
      openPalette();
    }
  }

  function renderResults() {
    const list = document.getElementById('cmd-results-list');
    if (!list) return;

    if (filteredCommands.length === 0) {
      list.innerHTML = `<li style="padding:20px;text-align:center;color:var(--text-muted);font-size:0.9rem;">No matching commands found.</li>`;
      return;
    }

    list.innerHTML = filteredCommands.map((cmd, idx) => `
      <li class="cmd-item ${idx === selectedIdx ? 'selected' : ''}" data-idx="${idx}">
        <div class="cmd-item-left">
          <i class="ph ${cmd.icon}"></i>
          <span>${cmd.title}</span>
        </div>
        <span class="cmd-tag">${cmd.tag}</span>
      </li>
    `).join('');

    list.querySelectorAll('.cmd-item').forEach(item => {
      item.addEventListener('click', () => {
        const idx = parseInt(item.getAttribute('data-idx'), 10);
        executeCommand(filteredCommands[idx]);
      });
    });
  }

  function executeCommand(cmd) {
    closePalette();
    if (cmd && cmd.action) {
      cmd.action();
    }
  }

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Easter Egg: Matrix Digital Rain
  function startMatrixRain() {
    let canvas = document.getElementById('matrix-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'matrix-canvas';
      canvas.style.position = 'fixed';
      canvas.style.inset = '0';
      canvas.style.zIndex = '9999';
      canvas.style.pointerEvents = 'none';
      canvas.style.opacity = '0.92';
      document.body.appendChild(canvas);
    }

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const chars = '0123456789ABCDEF01DAIYANRAHMANUIUBUSTRACKER';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    let frames = 0;
    const interval = setInterval(() => {
      ctx.fillStyle = 'rgba(8, 9, 13, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00dfd8';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      frames++;
      if (frames > 280) { // Auto clean up after ~8 seconds
        clearInterval(interval);
        canvas.remove();
      }
    }, 33);

    if (window.showToast) {
      window.showToast('Matrix Rain Mode Activated! Press Esc to dismiss.');
    }
  }

  return { init, openPalette, closePalette };
})();

document.addEventListener('DOMContentLoaded', CommandPalette.init);
