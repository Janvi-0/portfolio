# Janvi — Software Engineer Portfolio

A modern, high-performance, responsive portfolio web application engineered with **React 19**, **TypeScript**, **Tailwind CSS 4**, and **Framer Motion**. Designed for showcasing software engineering expertise, multimodal AI research (*DentalGPT*), full-stack projects, competitive programming achievements, and leadership contributions.

---

## Features

- ⚡ **Interactive Hero Section**: Features dynamic typing animation for developer roles and a live VS Code-styled code editor card preview.
- 🎨 **3-Mode Theme Switcher**: Toggle between Light, Dark, and System modes with instant theme persistence.
- 🎯 **Interactive Skills Matrix**: Categorized skill sections covering Programming Languages, Frontend, Backend, AI & ML, Databases, Tools, and Core CS Fundamentals.
- 📁 **Featured Projects Showcase**: Detailed cards with tech stack badges, live demo links, repository links, and expandable descriptions.
- 🔬 **Multimodal AI Research**: Highlighted research project section on *DentalGPT*, incorporating Gemini 1.5 Vision API, LangChain, and FAISS vector databases.
- 🏆 **Honors & Achievements**: Metric-focused cards highlighting 400+ LeetCode solutions, AIR 16 in NAAT, and SIH 2025 qualification.
- 👥 **Leadership & Outreach**: Interactive timeline detailing roles such as Oratory Head and Media Coordinator at NIT Kurukshetra.
- 📬 **Contact & Social Connect**: Direct email links, quick copy-to-clipboard functionality, and social profile links (GitHub, LinkedIn, LeetCode).
- 📱 **Fully Responsive Layout**: Built with mobile-first responsive architecture and custom cursor micro-interactions on desktop.

---

## Tech Stack

### Frontend & Logic
- **React 19** (`react`, `react-dom`)
- **TypeScript** (~6.0)
- **Vite** (^8.1) — Fast build tool and development server

### Styling & Animation
- **Tailwind CSS 4** (`@tailwindcss/postcss`) — Utility-first CSS framework
- **Framer Motion** (^12.42) — Production-ready motion and animation library
- **Lucide React** (^1.26) — Modern, clean icon library
- **clsx** & **tailwind-merge** — Conditional class utility management

### AI & Full Stack Capabilities (Featured Projects)
- **Gemini 1.5 Vision API** & **LangChain**
- **FAISS Vector DB** & **Sentence-Transformers**
- **Node.js**, **Express.js**, **PostgreSQL**, **Prisma ORM**

---

## Folder Structure

```text
portfolio/
├── public/                 # Static assets (favicons, SVG icons)
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/         # Modular React components
│   │   ├── common/         # Generic UI components (Badge, GlassCard, CustomCursor, etc.)
│   │   ├── layout/         # Application layout (Navbar, Footer, LoadingScreen)
│   │   └── sections/       # Page sections (Hero, About, Skills, Projects, Research, etc.)
│   ├── context/            # React context providers (ThemeContext for theme management)
│   ├── data/               # Centralized data model (portfolioData.ts)
│   ├── types/              # TypeScript type declarations & interfaces
│   ├── utils/              # Helper utility functions (cn.ts)
│   ├── App.tsx             # Root component with scroll observer & theme wrapper
│   ├── index.css           # Global CSS variables, custom utilities & glassmorphism
│   └── main.tsx            # Application entry point
├── index.html              # HTML5 entry with meta descriptions & Schema.org JSON-LD
├── vercel.json             # Vercel deployment configuration & SPA routing rewrites
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Scripts & project dependencies
```

---

## Installation

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm (v9.0.0 or higher)

### Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Janvi-0/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

---

## Production Build

To compile and build the application for production deployment:

```bash
npm run build
```

This runs TypeScript type checking (`tsc`) followed by Vite's production bundler, producing optimized static assets inside the `dist/` directory.

---

## Preview

To locally preview the generated production build:

```bash
npm run preview
```

---

## Deployment

### Deploying to Vercel

This project is pre-configured for seamless zero-config deployment on **Vercel**.

1. **Deploy using Vercel CLI**:
   ```bash
   npx vercel --prod
   ```

2. **Alternatively, via Vercel Dashboard**:
   - Push your changes to GitHub.
   - Import the repository on [Vercel](https://vercel.com).
   - Select **Vite** as the Framework Preset.
   - Click **Deploy**.

The included `vercel.json` ensures all client-side navigation routes fallback properly to `index.html`.

---

## Screenshots

> *Placeholder: Add application screenshots here.*

| Desktop Dark Theme | Mobile View |
|:---:|:---:|
| ![Desktop Screenshot](https://via.placeholder.com/800x450?text=Desktop+Portfolio+Preview) | ![Mobile Screenshot](https://via.placeholder.com/350x700?text=Mobile+Portfolio+Preview) |

---

## Future Improvements

- 🌐 **Blog & Technical Articles Section**: Integration with MDX or Hashnode API to publish software engineering articles.
- ⚡ **Interactive Terminal / CLI Mode**: Add a command-line drawer mode for keyboard-first visitors to query developer stats.
- 🧪 **Live AI Sandbox**: Embed interactive micro-demos for *DentalGPT* and *AI Website Builder*.
- 📊 **LeetCode Analytics Card**: Fetch real-time LeetCode API data for live problem count updates.

---

## License

This project is licensed under the [MIT License](LICENSE).
