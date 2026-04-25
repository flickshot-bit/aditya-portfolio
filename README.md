markdown
# Aditya Kumar – Developer Portfolio

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-badge-id/deploy-status)](https://aditya-gsap-site.netlify.app)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?logo=greensock)](https://greensock.com/gsap/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev/)

> **Cinematic portfolio** for a full‑stack developer & UI/UX designer.  
> Built with React, GSAP (ScrollTrigger, matchMedia, parallax), Framer Motion, and Tailwind CSS.  
> Fully responsive with a premium loader, 3D tilt, magnetic social icons, and smooth scroll‑triggered animations.

🌐 **Live Demo:** [aditya-gsap-site.netlify.app](https://aditya-gsap-site.netlify.app)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **Premium loader** | GSAP timeline with progress bar, micro‑pause, text fade‑out & slide‑up exit |
| **3D tilt effect** | Mouse‑controlled depth on hero image (desktop only) |
| **Parallax scrolling** | Background gradient and hero image move at different speeds |
| **ScrollTrigger reveals** | Projects, skills, and process sections fade/translate into view |
| **Magnetic social icons** | Icons follow cursor with smooth easing (desktop) |
| **Fully responsive** | Tailwind breakpoints + percentage positions for mobile, tablet & desktop |
| **GPU accelerated** | `will-change` and transform translations for 60fps smoothness |
| **Copy email to clipboard** | One‑click copy with visual feedback |
| **Glitch & cyber‑punk aesthetics** | Custom CSS keyframes for glitching text and flickering effects |
| **SPA routing ready** | Includes `_redirects` file for Netlify / Cloudflare Pages |

---

## 🛠️ Tech Stack

| Category       | Technologies                                                                 |
|----------------|------------------------------------------------------------------------------|
| **Frontend**   | React 18, Framer Motion, GSAP (ScrollTrigger, matchMedia)                    |
| **Styling**    | Tailwind CSS 3, custom CSS keyframes                                         |
| **Build tool** | Vite                                                                         |
| **Hosting**    | Netlify (with `_redirects` for React Router)                                 |

---

## 📁 Project Structure
portfolio/
├── public/
│ └── _redirects # Netlify SPA routing support
├── src/
│ ├── assets/ # Images (front1.png, cafe.png, etc.)
│ ├── pages/
│ │ └── Home.jsx # Main portfolio component (all animations)
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css # Tailwind directives + font imports
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json

text

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
Open http://localhost:5173 – hot reload enabled.

🧪 Build & Preview
bash
# Create production build
npm run build

# Preview the built site locally
npm run preview
The dist folder contains all optimised assets.

🌍 Deployment
The site is configured for Netlify (also works on Vercel / Cloudflare Pages).

Deploy to Netlify (drag & drop)
Run npm run build

Drag the generated dist folder onto Netlify Drop

Deploy with Git (automated)
Push your code to GitHub

On Netlify: New site from Git → select your repo

Build settings:

Build command: npm run build

Publish directory: dist

Click Deploy

The public/_redirects file ensures React Router works on refresh / direct URLs.

🎨 Customisation
What to change	Where to look
Personal info (name, bio, email)	Home.jsx – hero section & contact area
Projects cards	projects array in Home.jsx
Skills list	skills object in Home.jsx
Brand colour (red)	bg-[#cc0012] and gradient stops in Home.jsx
Animation speeds	duration / delay values inside GSAP timelines
Fonts	index.css and Google Fonts import
📄 License
Distributed under the MIT License. See LICENSE for more information.

🙏 Acknowledgements
GSAP – ScrollTrigger, matchMedia, timeline

Framer Motion – React gestures & entrance animations

Tailwind CSS – Utility‑first styling

Vite – Fast builds

Netlify – Free hosting with global CDN

📬 Contact
Aditya Kumar
📧 adityak58551@gmail.com
🔗 linkedin.com/in/aditya-kumar-2369ab387
🐙 github.com/flickshot-bit

Built with ❤️ using React, GSAP & Tailwind CSS.
