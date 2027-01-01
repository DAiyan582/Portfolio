<div align="center">

# Daiyan Rahman — Portfolio

**UI Designer · Software Developer · Photographer**

A fast, responsive personal portfolio showcasing software engineering, AI/ML, IoT, UI/UX design, and documentary photography — built with clean HTML, CSS, JavaScript, and interactive editorial project showcases.

[![GitHub](https://img.shields.io/badge/GitHub-DAiyan582-181717?style=for-the-badge&logo=github)](https://github.com/DAiyan582)
[![PhotoCrowd](https://img.shields.io/badge/Photography-PhotoCrowd-1A1A1A?style=for-the-badge&logo=camera)](https://www.photocrowd.com/daiyanrahman/)
[![Instagram](https://img.shields.io/badge/Instagram-@d__cikada3301-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/d_cikada3301/?__pwa=1)
[![Email](https://img.shields.io/badge/Email-Contact_Me-D0FF71?style=for-the-badge&logo=gmail&logoColor=1a1a1b)](mailto:daiyanrahman900@gmail.com)

</div>

---

## ✨ Key Features

- **Editorial Accordion Showcase (`Featured Projects` & `Photography`)** — Styled in condensed uppercase **Antonio** + **Inter** typography with `#d0ff71` lime accents, smooth expand/collapse animations, and hairline dividers matching the *"What I Can Do For You"* section.
- **Cursor-Following Hover Preview Popup** — Hovering any project or photography row on desktop reveals a floating preview card with subtle tilt, spring motion, project title, and tech/category badge.
- **Clickable Image Navigation** — Clicking any expanded project thumbnail smoothly navigates to `projects.html` or the dedicated photography series page.
- **SEO & Metadata Guard** — Clean `<title>`, `description`, `author`, Open Graph, and Twitter/X tags protected by a lightweight runtime guard so hydrated scripts cannot revert page branding.
- **Contact & Navigation Fixes** — Verified `tel:` and `mailto:` links, unwrapped social profile links, valid single-`<h1>` heading hierarchy, updated copyright notice, and a client-side contact form handler with toast notifications.
- **Branded `404.html` & Local Static Server** — Includes a custom dark-mode 404 fallback page served by `server.js` alongside one-click Windows startup via `open_portfolio.bat`.
- **Deployment Ready** — Pre-configured `vercel.json` (fresh cache headers + static `.html` routing) and `.vercelignore` / `.gitignore` for clean, secure deployments.

---

## 🚀 Featured GitHub Projects

All engineering projects featured on the home page are curated directly from [`DAiyan582`](https://github.com/DAiyan582):

| # | Project | Stack | Highlights | Links |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **DSAhub — Dynamic DSA Practice Platform** | JavaScript | 30+ interactive challenges, Piston API runner (15+ languages), zero-dependency client-side platform | [GitHub](https://github.com/DAiyan582/DSA_HUB) · [Live Demo](https://dsa-app-ten.vercel.app/) |
| **2** | **SMISHING Detector — Hybrid AI SMS Defense** | Python, Flask | Dual-input 1D-CNN + TF-IDF model (93.17% accuracy) for English & Bangla SMS spam/phishing detection | [GitHub](https://github.com/DAiyan582/Computer-Security) |
| **3** | **EcoRoute — Green Transport Route for BD** | Python, Flask, Leaflet.js | Dhaka urban routing (27 landmarks / 37 segments), Random Forest CO₂ model (`R² = 0.9965`), Pareto routing & XAI | [GitHub](https://github.com/DAiyan582/Green-Transport-Route-for-BD) |
| **4** | **Cricket Match Simulator (C)** | C | Console-based 50-over ODI engine with stochastic events, live telemetry & automated scorecard export | [GitHub](https://github.com/DAiyan582/Cricket-Game) |
| **5** | **Smart Agribot — IoT Agriculture Rover** | C++, Arduino | Autonomous Arduino Nano rover for sowing, spraying, weeding & navigation via Bluetooth telemetry | [GitHub](https://github.com/DAiyan582/EEE-project) |

---

## 📸 Photography Series (Daiyan Studio)

| # | Series | Category | Page |
| :-: | :--- | :--- | :--- |
| **1** | **A Egg Seller** | Documentary & Street Photography | [`projects/pantone-very-peri-poster-design.html`](projects/pantone-very-peri-poster-design.html) |
| **2** | **Rhythm of Life** | Cinematic & Highway Photography | [`projects/intenza-brand-boutique-e-gift-card-design.html`](projects/intenza-brand-boutique-e-gift-card-design.html) |
| **3** | **Natures & Botanica** | Macro & Botanical Fine Art | [`projects/innovatetech-identity-rollout.html`](projects/innovatetech-identity-rollout.html) |
| **4** | **My Crush — Feline Portraiture** | Animal Portraiture & Storytelling | [`projects/vistahaven-stunning-real-estate-template.html`](projects/vistahaven-stunning-real-estate-template.html) |

---

## 📁 Project Structure

```text
Portfolio/
├── index.html                  # Home page (Hero, Services, About, Featured Projects & Photography, Contact)
├── about.html                  # About & experience page
├── projects.html               # Full projects gallery page
├── 404.html                    # Branded dark-mode 404 fallback page
├── server.js                   # Lightweight local Node.js static server (port 3000)
├── open_portfolio.bat          # One-click Windows launcher
├── vercel.json                 # Vercel routing & cache-control configuration
├── .vercelignore               # Excludes local/sensitive files from Vercel deploys
├── .gitignore                  # Git ignore rules
├── css/
│   ├── github-projects.css     # Accordion showcase & hover preview popup styles
│   └── style.css               # Additional design system styles
├── js/
│   ├── github-projects.js      # Featured Projects & Photography renderer + hover popup
│   ├── portfolio-fixes.js      # Runtime DOM/link/footer patcher & contact form toast handler
│   ├── main.js                 # Core UI utilities
│   ├── gallery.js              # Gallery interactions
│   ├── simulators.js           # Interactive project simulators
│   └── terminal.js             # Command palette & terminal mode
├── assets/
│   ├── data/
│   │   ├── github-repos.json   # Structured GitHub README projects & photography data
│   │   ├── projects.json       # Full portfolio project metadata
│   │   └── projects.js         # Project data module
│   └── images/                 # Local project covers (including custom EcoRoute, Cricket & Agribot art)
└── projects/                   # Individual project & photography detail pages
```

---

## 🛠️ Run Locally

### Option 1 — One-click (Windows)
Double-click **`open_portfolio.bat`**. It automatically starts the local server and opens `http://localhost:3000`.

### Option 2 — Terminal (Node.js)
```bash
git clone https://github.com/DAiyan582/Portfolio.git
cd Portfolio
node server.js
```
Then open **`http://localhost:3000`** in your browser.

---

## ☁️ Deployment

### Deploy on Vercel (Recommended)
1. Go to [vercel.com/new](https://vercel.com/new) and import **`DAiyan582/Portfolio`** (`main` branch).
2. Keep defaults:
   - **Framework Preset:** `Other`
   - **Build Command:** *(empty)*
   - **Output Directory:** `.`
3. Click **Deploy**. `vercel.json` is already configured with `cleanUrls: false` and `must-revalidate` cache headers so updates appear immediately.

### Deploy via Vercel CLI
```powershell
npx.cmd vercel login
npx.cmd vercel --prod --yes
```

---

## 🤝 Connect

- **GitHub:** [github.com/DAiyan582](https://github.com/DAiyan582)
- **Instagram:** [@d_cikada3301](https://www.instagram.com/d_cikada3301/?__pwa=1)
- **PhotoCrowd:** [photocrowd.com/daiyanrahman](https://www.photocrowd.com/daiyanrahman/)
- **Email:** [daiyanrahman900@gmail.com](mailto:daiyanrahman900@gmail.com)
- **Phone:** [+880 1752122222](tel:+8801752122222)

---

<div align="center">
  <sub>© 2027 Daiyan Rahman. All Rights Reserved.</sub>
</div>
