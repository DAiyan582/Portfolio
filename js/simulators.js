/* ==========================================================================
   DAIYAN RAHMAN PORTFOLIO — INTERACTIVE LABS & LIVE SIMULATORS
   ========================================================================== */

// --- 1. BUS TRACKER LIVE SIMULATOR ---
const BusSimulator = (() => {
  const routes = {
    'route-1': {
      name: 'Route 1: Dhanmondi ⇄ UIU Campus',
      stops: ['Dhanmondi 27', 'Farmgate', 'Mohakhali Flyover', 'Natun Bazar', 'UIU Campus Gate'],
      totalDistKm: 14.5,
      busId: 'Bus #04 (Green Line)'
    },
    'route-2': {
      name: 'Route 2: Mirpur 10 ⇄ UIU Campus',
      stops: ['Mirpur 10', 'Shewrapara', 'Jahangir Gate', 'Badda Link Rd', 'UIU Campus Gate'],
      totalDistKm: 16.2,
      busId: 'Bus #07 (Blue Express)'
    },
    'route-3': {
      name: 'Route 3: Uttara ⇄ UIU Campus',
      stops: ['House Building', 'Airport', 'Khilkhet', 'Kuril Flyover', 'UIU Campus Gate'],
      totalDistKm: 18.0,
      busId: 'Bus #11 (Campus Shuttle)'
    }
  };

  let activeRouteKey = 'route-1';
  let progress = 0.25; // 0.0 to 1.0
  let isMoving = true;
  let animFrame = null;
  let speedKmH = 34;

  function init() {
    const routeSelect = document.getElementById('bus-route-select');
    if (routeSelect) {
      routeSelect.addEventListener('change', (e) => {
        activeRouteKey = e.target.value;
        progress = 0.1;
        updateUI();
      });
    }

    const toggleBtn = document.getElementById('bus-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        isMoving = !isMoving;
        toggleBtn.innerHTML = isMoving ? '<i class="ph ph-pause"></i> Pause Bus' : '<i class="ph ph-play"></i> Resume Bus';
      });
    }

    const speedBtn = document.getElementById('bus-speed-btn');
    if (speedBtn) {
      speedBtn.addEventListener('click', () => {
        speedKmH = speedKmH === 34 ? 55 : speedKmH === 55 ? 20 : 34;
        const speedVal = document.getElementById('bus-speed-val');
        if (speedVal) speedVal.textContent = `${speedKmH} km/h`;
      });
    }

    loop();
  }

  function loop() {
    if (isMoving) {
      progress += (speedKmH / 10000);
      if (progress > 1) progress = 0;
      updateUI();
    }
    animFrame = requestAnimationFrame(loop);
  }

  function updateUI() {
    const route = routes[activeRouteKey];
    const path = document.getElementById('bus-route-path');
    const busMarker = document.getElementById('bus-svg-marker');

    if (path && busMarker) {
      const pathLength = path.getTotalLength();
      const point = path.getPointAtLength(progress * pathLength);
      busMarker.setAttribute('transform', `translate(${point.x - 14}, ${point.y - 14})`);
    }

    // Determine current & next stop
    const stopCount = route.stops.length;
    const currentStopIdx = Math.floor(progress * (stopCount - 1));
    const nextStopIdx = Math.min(currentStopIdx + 1, stopCount - 1);

    const nextStopEl = document.getElementById('bus-next-stop');
    if (nextStopEl) nextStopEl.textContent = route.stops[nextStopIdx];

    const etaSeconds = Math.max(15, Math.floor((1 - (progress * (stopCount - 1) - currentStopIdx)) * 180));
    const mins = Math.floor(etaSeconds / 60);
    const secs = etaSeconds % 60;
    const etaEl = document.getElementById('bus-eta-val');
    if (etaEl) etaEl.textContent = `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;

    const progBar = document.getElementById('bus-prog-bar');
    if (progBar) progBar.style.width = `${Math.round(progress * 100)}%`;
  }

  return { init };
})();

// --- 2. SPAM MESSAGE DETECTION ML SIMULATOR ---
const SpamSimulator = (() => {
  // Weighted vocabulary model derived from SMS Spam benchmarks
  const spamDictionary = {
    'free': 3.8, 'win': 4.2, 'winner': 4.5, 'cash': 3.5, 'prize': 4.0, 'claim': 3.7,
    'urgent': 3.9, 'congratulations': 3.6, 'selected': 2.8, 'call': 2.1, 'text': 2.0,
    'txt': 3.2, 'stop': 2.4, 'reply': 2.2, 'now': 1.8, 'offer': 3.1, 'credit': 3.4,
    'loan': 3.5, 'guaranteed': 3.9, 'account': 2.5, 'suspended': 3.8, 'verify': 3.2,
    'password': 3.0, 'bank': 2.8, 'otp': 2.0, 'click': 3.4, 'link': 2.6, 'http': 3.8,
    'https': 3.5, 'dollar': 3.2, '$': 3.8, '£': 4.0, 'taka': 2.0, 'lottery': 4.6,
    'expire': 3.1, 'immediate': 3.3, 'reward': 3.7, 'bonus': 3.4, 'dating': 3.5
  };

  const hamDictionary = {
    'meeting': 2.5, 'class': 2.8, 'assignment': 3.2, 'project': 3.0, 'campus': 2.8,
    'exam': 3.0, 'lecture': 2.9, 'university': 2.5, 'thanks': 2.4, 'hello': 1.5,
    'tomorrow': 2.1, 'schedule': 2.2, 'faculty': 2.8, 'room': 2.0, 'library': 2.5,
    'discuss': 2.4, 'report': 2.2, 'bus': 1.8, 'route': 1.5, 'see': 1.2
  };

  const presets = {
    lottery: "CONGRATULATIONS! You have been selected as the official winner of our $1,000,000 cash prize! Claim your urgent prize immediately by clicking https://reward-claim.xyz or reply NOW.",
    phish: "URGENT SECURITY ALERT: Your bank account access has been suspended due to unauthorized activity. Please verify your password and credentials within 24 hours at https://secure-bank-login.net.",
    ham_meeting: "Hi Daiyan, can we schedule a quick sync tomorrow at 3 PM in Room 402 to review the UIU Bus Tracker architecture and system performance report?",
    ham_class: "Dear students, the Data Structures & Algorithms lab session on Binary Search Trees has been moved to Thursday morning in Lab 3.",
    promo: "Exclusive weekend offer! Get 80% discount on fast personal loans with zero credit check. Apply today, limited seats available!"
  };

  function init() {
    const textarea = document.getElementById('spam-input-text');
    if (textarea) {
      textarea.addEventListener('input', () => evaluate(textarea.value));
    }

    const presetBtns = document.querySelectorAll('.spam-preset-btn');
    presetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-preset');
        if (presets[type] && textarea) {
          textarea.value = presets[type];
          evaluate(textarea.value);
        }
      });
    });

    // Run initial evaluation
    if (textarea) evaluate(textarea.value);
  }

  function evaluate(text) {
    if (!text || text.trim().length === 0) {
      updateResult(0, [], 'HAM');
      return;
    }

    const tokens = text.toLowerCase()
      .replace(/[^a-z0-9$£]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 1);

    let spamScore = 0;
    let hamScore = 0;
    const detectedTriggers = [];

    tokens.forEach(token => {
      if (spamDictionary[token]) {
        spamScore += spamDictionary[token];
        detectedTriggers.push(token);
      }
      if (hamDictionary[token]) {
        hamScore += hamDictionary[token];
      }
    });

    // Check for URLs or dollar symbols
    if (/https?:\/\//i.test(text)) spamScore += 3.5;
    if (/[$£]/.test(text)) spamScore += 2.5;

    // Logistic Sigmoid probability mapping
    const netLogit = (spamScore - hamScore * 1.2) - 1.5;
    let prob = 1 / (1 + Math.exp(-netLogit));
    if (spamScore === 0 && hamScore > 0) prob = 0.02;

    const isSpam = prob >= 0.5;
    updateResult(prob, [...new Set(detectedTriggers)], isSpam ? 'SPAM' : 'HAM');
  }

  function updateResult(prob, triggers, classification) {
    const banner = document.getElementById('spam-banner');
    const percentEl = document.getElementById('spam-prob-percent');
    const fillBar = document.getElementById('spam-prob-fill');
    const triggersContainer = document.getElementById('spam-keywords-list');

    const pct = Math.round(prob * 100);

    if (banner) {
      if (classification === 'SPAM') {
        banner.className = 'classification-banner is-spam';
        banner.innerHTML = `<i class="ph ph-warning-octagon"></i> SPAM DETECTED (${pct}%)`;
      } else {
        banner.className = 'classification-banner is-ham';
        banner.innerHTML = `<i class="ph ph-shield-check"></i> LEGITIMATE (HAM) (${100 - pct}%)`;
      }
    }

    if (percentEl) percentEl.textContent = `${pct}%`;
    if (fillBar) fillBar.style.width = `${pct}%`;

    if (triggersContainer) {
      if (triggers.length === 0) {
        triggersContainer.innerHTML = '<span style="color:var(--text-muted);font-size:0.8rem;">No suspicious trigger patterns detected</span>';
      } else {
        triggersContainer.innerHTML = triggers.map(w => `<span class="trigger-chip">${w}</span>`).join('');
      }
    }
  }

  return { init };
})();

// --- 3. DSA-HUB ALGORITHM & VISUALIZER SIMULATOR ---
const DsaSimulator = (() => {
  const problems = {
    'two-sum': {
      title: 'Two Sum (Hash Map vs Two Pointers)',
      array: [2, 7, 11, 15, 18, 22],
      target: 26,
      pointers: { left: 1, right: 4 }, // 7 + 18 = 25; 11 + 15 = 26
      complexity: 'Time: O(N) | Space: O(1)',
      codes: {
        cpp: `// C++ Two Pointers Solution (Sorted Array)
vector<int> twoSum(vector<int>& numbers, int target) {
    int left = 0, right = numbers.size() - 1;
    while (left < right) {
        int sum = numbers[left] + numbers[right];
        if (sum == target) return {left, right};
        if (sum < target) left++;
        else right--;
    }
    return {};
}`,
        py: `# Python Two Pointers Solution
def two_sum(numbers, target):
    left, right = 0, len(numbers) - 1
    while left < right:
        cur_sum = numbers[left] + numbers[right]
        if cur_sum == target:
            return [left, right]
        elif cur_sum < target:
            left += 1
        else:
            right -= 1
    return []`,
        js: `// JavaScript Two Pointers Solution
function twoSum(numbers, target) {
    let left = 0, right = numbers.length - 1;
    while (left < right) {
        const sum = numbers[left] + numbers[right];
        if (sum === target) return [left, right];
        if (sum < target) left++;
        else right--;
    }
    return [];
}`
      }
    },
    'binary-search': {
      title: 'Binary Search (Logarithmic Division)',
      array: [3, 9, 14, 21, 35, 47, 59, 72],
      target: 35,
      pointers: { left: 0, right: 7, mid: 4 },
      complexity: 'Time: O(log N) | Space: O(1)',
      codes: {
        cpp: `// C++ Binary Search
int binarySearch(vector<int>& arr, int target) {
    int low = 0, high = arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
        py: `# Python Binary Search
def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
        js: `// JavaScript Binary Search
function binarySearch(arr, target) {
    let low = 0, high = arr.length - 1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`
      }
    }
  };

  let curProbKey = 'two-sum';
  let curLang = 'cpp';
  let step = 0;

  function init() {
    const probSelect = document.getElementById('dsa-prob-select');
    if (probSelect) {
      probSelect.addEventListener('change', (e) => {
        curProbKey = e.target.value;
        step = 0;
        render();
      });
    }

    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        langBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        curLang = btn.getAttribute('data-lang');
        renderCode();
      });
    });

    const stepBtn = document.getElementById('dsa-step-btn');
    if (stepBtn) {
      stepBtn.addEventListener('click', () => {
        step = (step + 1) % 4;
        renderVisualization();
      });
    }

    render();
  }

  function render() {
    renderVisualization();
    renderCode();
  }

  function renderVisualization() {
    const prob = problems[curProbKey];
    const visualBox = document.getElementById('dsa-array-box');
    const statusMsg = document.getElementById('dsa-status-msg');

    if (!visualBox) return;

    if (curProbKey === 'two-sum') {
      let l = 0, r = prob.array.length - 1;
      if (step === 1) { l = 1; r = 5; }
      if (step === 2) { l = 2; r = 3; } // 11 + 15 = 26 MATCH!
      if (step === 3) { l = 2; r = 3; }

      const sum = prob.array[l] + prob.array[r];
      const matched = sum === prob.target;

      visualBox.innerHTML = prob.array.map((val, idx) => {
        let cls = 'array-cell';
        if (idx === l) cls += ' pointer-left';
        if (idx === r) cls += ' pointer-right';
        if (matched && (idx === l || idx === r)) cls += ' matched';
        return `<div class="${cls}">
          <span>${val}</span>
          <span class="cell-idx">[${idx}]</span>
        </div>`;
      }).join('');

      if (statusMsg) {
        statusMsg.innerHTML = matched
          ? `<span style="color:var(--accent-emerald)"><i class="ph ph-check-circle"></i> MATCH FOUND! arr[${l}] (${prob.array[l]}) + arr[${r}] (${prob.array[r]}) = Target ${prob.target}</span>`
          : `<span>Checking left=[${l}] (${prob.array[l]}) + right=[${r}] (${prob.array[r]}) = <b>${sum}</b> (Target: ${prob.target})</span>`;
      }
    } else if (curProbKey === 'binary-search') {
      let low = 0, high = prob.array.length - 1, mid = Math.floor((low + high) / 2);
      if (step === 1) { low = 4; high = 7; mid = 5; } // check 47
      if (step === 2) { low = 4; high = 4; mid = 4; } // check 35 MATCH!

      const matched = prob.array[mid] === prob.target;

      visualBox.innerHTML = prob.array.map((val, idx) => {
        let cls = 'array-cell';
        if (idx === mid) cls += matched ? ' matched' : ' pointer-left';
        return `<div class="${cls}">
          <span>${val}</span>
          <span class="cell-idx">[${idx}]</span>
        </div>`;
      }).join('');

      if (statusMsg) {
        statusMsg.innerHTML = matched
          ? `<span style="color:var(--accent-emerald)"><i class="ph ph-check-circle"></i> TARGET FOUND! arr[${mid}] == ${prob.target}</span>`
          : `<span>Checking mid=[${mid}] (${prob.array[mid]}) vs Target (${prob.target})...</span>`;
      }
    }
  }

  function renderCode() {
    const prob = problems[curProbKey];
    const codeEl = document.getElementById('dsa-code-display');
    const compEl = document.getElementById('dsa-complexity-tag');

    if (codeEl && prob.codes[curLang]) {
      codeEl.textContent = prob.codes[curLang];
    }
    if (compEl) {
      compEl.textContent = prob.complexity;
    }
  }

  return { init };
})();

// Document Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  // Tab Switching
  const tabBtns = document.querySelectorAll('.lab-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.lab-panel').forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      const panel = document.getElementById(targetId);
      if (panel) panel.classList.add('active');
    });
  });

  BusSimulator.init();
  SpamSimulator.init();
  DsaSimulator.init();
});
