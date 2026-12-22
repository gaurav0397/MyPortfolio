# Gaurav Jaiswal — Portfolio Website

Personal portfolio for **Gaurav Jaiswal**, Senior Software Engineer specializing in **.NET**, **Cloud-Native Architecture (Azure & AWS)**, and **Generative AI (LLMs, RAG, MCP, AI Agents)**.

Built with a dark cyber-minimalist aesthetic inspired by Linear, Vercel, and Raycast.

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 3 (custom glassmorphism, gradient borders, holographic badge sheen)
- **Motion:** Framer Motion (scroll reveals, magnetic buttons, `layoutId` transitions, portaled drawers)
- **Icons:** Lucide React
- **Typography:** Space Grotesk, Inter, JetBrains Mono

## Key Features

- **Ambient Cyber Grid & Spotlight Cards:** Mouse-reactive radial gradient background with 1px translucent gradient borders that illuminate under the cursor.
- **Interactive Hero Runtime Card:** Switch between an interactive terminal (`whoami`, `stack`, `agents`, `status`, `help`, `clear`) and a live **Topology** canvas network visualizing distributed microservices and AI nodes.
- **Scrollspy Navbar & Command Palette:** Translucent top bar with a live `SYSTEM STATUS: AVAILABLE` indicator, active section tracking, mobile drawer, and Raycast-style `Ctrl / ⌘ + K` quick navigation palette.
- **Filterable Bento Tech Stack:** Interactive category filters with a highlighted **AI & Generative AI** card.
- **Experience Timeline:** Scroll-linked glowing vertical timeline with expandable technical and architecture focus details.
- **Featured Case Studies:** Equal-height project cards with compact 2×2 architecture flow previews and a portaled slide-over drawer containing challenge, implementation, and outcome details.
- **Education & Certifications:** Compact split section with holographic metallic certification badges.
- **Contact Footer & Print-Ready Resume:** Direct LinkedIn, GitHub, and Email links, one-click **Copy Email** with toast confirmation, and downloadable print-ready resume (`public/Gaurav_Jaiswal_Resume.html`).

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)

### Install & Run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

> **Windows PowerShell tip:** If script execution policy blocks `npm.ps1`, use `npm.cmd` instead (for example, `npm.cmd install` and `npm.cmd run dev`).

### Build & Preview Production

```bash
npm run build
npm run preview
```

The production bundle is output to `dist/`.

## Project Structure

```text
├── public/
│   └── Gaurav_Jaiswal_Resume.html   # Print-ready resume (replace with PDF if preferred)
├── src/
│   ├── components/
│   │   ├── AmbientBackground.tsx    # Mouse-reactive radial glow & grid
│   │   ├── BootLoader.tsx           # Quick intro loading transition
│   │   ├── CommandPalette.tsx       # Ctrl/Cmd + K quick jump modal
│   │   ├── ContactFooter.tsx        # Contact links & copy-email CTA
│   │   ├── EducationSection.tsx     # Degrees & holographic cert badges
│   │   ├── ExperienceSection.tsx    # Interactive vertical timeline
│   │   ├── HeroSection.tsx          # Hero copy & magnetic CTAs
│   │   ├── HeroTerminal.tsx         # Interactive terminal / topology switcher
│   │   ├── MagneticButton.tsx       # Magnetic hover interaction wrapper
│   │   ├── MetricsBar.tsx           # Impact metrics strip
│   │   ├── Navbar.tsx               # Scrollspy header & mobile drawer
│   │   ├── NodeNetworkCanvas.tsx    # Canvas 2D microservices/AI mesh
│   │   ├── ProjectsSection.tsx      # Case study cards & slide-over drawer
│   │   ├── SpotlightCard.tsx        # Mouse-tracking glass card primitive
│   │   ├── TechStackSection.tsx     # Filterable bento tech grid
│   │   └── Toast.tsx                # Transient notification banner
│   ├── data/
│   │   └── portfolio.ts             # All portfolio copy, links, experience & projects
│   ├── App.tsx                      # Page shell, scrollspy & global shortcuts
│   ├── index.css                    # Design tokens, glass surfaces & animations
│   └── main.tsx                     # React entry point
├── index.html
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Customization

- **Update content, links, or contact info:** Edit [src/data/portfolio.ts](src/data/portfolio.ts).
- **Replace the resume:** Drop your official PDF into `public/` and update `resumeUrl` and `resumeFilename` in `PROFILE` inside `src/data/portfolio.ts`.
- **Adjust theme colors/fonts:** Edit [tailwind.config.js](tailwind.config.js) and [src/index.css](src/index.css).

## Deployment

This is a static Vite SPA and deploys cleanly with zero backend configuration on:

- **Vercel / Netlify / Cloudflare Pages:**
  - Build command: `npm run build`
  - Output directory: `dist`

## Contact

- **Location:** Manikonda | Hyderabad, 5000081
- **Email:** [gauravjaiswal03@outlook.com](mailto:gauravjaiswal03@outlook.com)
- **LinkedIn:** [linkedin.com/in/gaurav-jaiswal-0311](https://www.linkedin.com/in/gaurav-jaiswal-0311/)
- **GitHub:** [github.com/gaurav0397](https://github.com/gaurav0397)
