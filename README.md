# Categorize UI Showcase

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Halecoder/categorize-ui-android-style-folder-patterns)

A visually stunning interactive showcase web application designed to demonstrate multiple UI patterns for displaying 'Folders with Categories' inside Dialogs and Modals. The application visualizes three distinct Android-inspired and modern mobile design styles: **Material List** (classic vertical hierarchy with ripple effects), **Visual Grid** (icon-centric card layouts), and **Modern Bottom Sheet** (slide-up drawers). Users interact via a central dashboard to trigger these view modes using mock file system data. Built with high-end visual polish, fluid Framer Motion animations, and responsive Dialogs (Desktop) / Drawers (Mobile).

## Features

- **Showcase Dashboard**: Hero section with control panel to launch UI pattern demos.
- **Material List Dialog**: Clean, list-based modal with text hierarchy and icons, inspired by Android settings.
- **Visual Grid Modal**: Card-based grid for quick visual category recognition, like file explorers.
- **Interactive Bottom Sheet**: Mobile-first Vaul drawer for modern categorization UX.
- Glassmorphism effects, gradient accents, dark mode support, and smooth micro-interactions.
- Fully responsive across devices with flawless mobile touch targets.
- Toast notifications for selections and zero runtime errors.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, React Router
- **UI Library**: shadcn/ui (Radix UI primitives), Tailwind CSS v3
- **Animations**: Framer Motion
- **Components**: Lucide React icons, Vaul (bottom sheets/drawers), Sonner (toasts)
- **State & Data**: Zustand, TanStack Query, Zod validation
- **Utilities**: clsx, tailwind-merge, class-variance-authority
- **Deployment**: Cloudflare Workers/Pages

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) (recommended package manager)
- [Node.js](https://nodejs.org/) (v18+ fallback)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) for Cloudflare deployment

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd categorize-ui-showcase
   ```

2. Install dependencies with Bun:
   ```
   bun install
   ```

### Development

1. Start the development server:
   ```
   bun dev
   ```
   Opens at `http://localhost:3000` (or `$PORT`).

2. Build for production:
   ```
   bun build
   ```

3. Lint and type-check:
   ```
   bun lint
   ```

## Usage

- **Dashboard**: Click pattern cards (Material List, Visual Grid, Bottom Sheet) to open interactive demos.
- **Interactions**: Select categories to trigger ripple effects and success toasts.
- **Mobile**: Bottom Sheet auto-adapts; test responsive behaviors.
- **Customization**: Edit `src/pages/HomePage.tsx` for core UI; mock data in utilities; extend via shadcn components.

Example interaction flow:
1. Land on dashboard → Click "Preview Material List".
2. Dialog opens with fade-in → Select category → Toast confirms → Close and try Bottom Sheet.

## Deployment

### Cloudflare Workers/Pages

1. Login to Cloudflare:
   ```
   wrangler login
   ```

2. Deploy:
   ```
   bun deploy
   ```
   Deploys to your Cloudflare account with automatic asset bundling.

3. Type generation (post-deploy):
   ```
   bun cf-typegen
   ```

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Halecoder/categorize-ui-android-style-folder-patterns)

For custom domains, KV storage, or Durable Objects, extend `worker/userRoutes.ts` following Hono patterns.

## Contributing

1. Fork and create a feature branch: `feat/new-pattern`.
2. Commit changes: `git commit -m "Add new grid pattern"`.
3. Ensure zero lint errors and full test coverage.
4. Open a Pull Request.

## License

MIT License. See [LICENSE](LICENSE) for details.

---

⭐ **Star this repo if you found it useful!** Built with ❤️ for rapid UI prototyping.