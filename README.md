# Portfolio CMS — Editorial Developer Portfolio

> A sophisticated, CMS-powered developer portfolio with editorial design, interactive project showcases, and a unique visual identity. Built with Next.js 15, Sanity CMS, and Tailwind CSS.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![Sanity](https://img.shields.io/badge/Sanity-CMS-F03E2F?logo=sanity)](https://sanity.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwindcss)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748?logo=prisma)](https://prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-336791?logo=postgresql)](https://postgresql.org/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11-pink?logo=framer)](https://framer.com/motion/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ✨ Features

### 🎨 Editorial Design System
- **Custom Typography** — Playfair Display (display) + Inter (body) for magazine-like readability
- **Sophisticated Color Palette** — Warm neutrals with purposeful accent colors (not generic blue/purple)
- **Editorial Layout** — Asymmetric grids, generous whitespace, thoughtful hierarchy
- **Paper Texture** — Subtle noise overlay for tactile, premium feel
- **Fluid Typography** — `clamp()` based responsive scaling across all breakpoints

### 📝 CMS-Powered Content (Sanity)
- **Projects** — Rich case studies with galleries, metrics, tech stacks, and live/repo links
- **Blog** — MDX support with series, tags, reading time, and cover images
- **Skills** — Categorized expertise with proficiency levels and years of experience
- **Experience** — Timeline with achievements, technologies, and company details
- **Site Config** — Navigation, footer, social links, and theme settings
- **Real-time Preview** — Instant updates via Sanity's preview mode

### 🎬 Premium Interactions
- **Lenis Smooth Scroll** — Buttery 1.4s duration with exponential easing
- **Framer Motion** — Staggered reveals, scroll-triggered animations, micro-interactions
- **GSAP-ready** — ScrollTrigger integration for complex scroll narratives
- **Reduced Motion** — Full `prefers-reduced-motion` support

### 🛠 Technical Excellence
- **Next.js 15 App Router** — Server Components, Streaming, Server Actions
- **TypeScript Strict** — End-to-end type safety with Sanity schema generation
- **Prisma + PostgreSQL** — Auth, analytics, and structured content
- **NextAuth v5** — GitHub OAuth + credentials with role-based access
- **Tailwind CSS v3.4** — Custom design tokens, not utility overrides

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL 15+ (or Docker)
- Sanity.io account (free tier)
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Getsuga01/portfolio-cms.git
cd portfolio-cms

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env
# Edit .env with your values (see Configuration below)

# Set up database
pnpm db:generate
pnpm db:push

# Start Sanity Studio (separate terminal)
pnpm studio

# Start development server
pnpm dev
```

Visit `http://localhost:3000` (app) and `http://localhost:3333` (Sanity Studio)

### Sanity Studio Setup

```bash
# Initialize Sanity project (first time only)
npx sanity@latest init

# Deploy studio to Sanity hosting
pnpm deploy:studio
```

## ⚙️ Configuration

### Environment Variables

```env
# Database (Prisma)
DATABASE_URL="postgresql://user:password@localhost:5432/portfolio_cms?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"

# OAuth
GITHUB_ID="your-github-client-id"
GITHUB_SECRET="your-github-client-secret"

# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID="your-project-id"
NEXT_PUBLIC_SANITY_DATASET="production"
SANITY_API_TOKEN="your-api-token"  # For preview mode
```

### Sanity Schema Overview

Key document types in `sanity/schemaTypes/`:

```typescript
// Project — Rich case studies
{
  title: string,
  slug: slug,
  shortDesc: text,
  description: portableText,
  thumbnail: image,
  coverImage: image,
  gallery: array<image>,
  demoUrl: url,
  repoUrl: url,
  caseStudy: portableText,
  tags: array<reference(tag)>,
  technologies: array<reference(technology)>,
  metrics: array<object>,
  featured: boolean,
  order: number,
}

// Blog Post — MDX-ready
{
  title: string,
  slug: slug,
  excerpt: text,
  content: portableText,
  coverImage: image,
  publishedAt: datetime,
  tags: array<reference(tag)>,
  series: reference(series),
}

// Technology — Categorized tech stack
{
  name: string,
  slug: slug,
  category: "FRONTEND" | "BACKEND" | "DATABASE" | "DEVOPS" | "DESIGN" | "AI_ML" | "OTHER",
  icon: string,  // lucide icon name
  color: string, // hex
  website: url,
  description: text,
}
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Admin auth pages
│   ├── admin/             # Admin dashboard (protected)
│   ├── api/               # API routes
│   ├── blog/              # Blog pages (dynamic)
│   ├── projects/          # Project pages (dynamic)
│   ├── globals.css        # Global styles + design tokens
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/
│   ├── ui/                # Base UI components
│   ├── hero.tsx           # Landing hero
│   ├── featured-projects.tsx
│   ├── about.tsx
│   ├── skills.tsx
│   ├── experience.tsx
│   ├── blog-preview.tsx
│   ├── cta.tsx
│   ├── footer.tsx
│   ├── providers.tsx      # Context providers
│   └── lenis-provider.tsx # Smooth scroll
├── lib/
│   ├── auth.ts            # NextAuth configuration
│   ├── db.ts              # Prisma client
│   ├── sanity.ts          # Sanity client + queries
│   └── utils.ts           # Utility functions
├── sanity/                # Sanity Studio config
│   ├── schemaTypes/       # Document schemas
│   └── structure.ts       # Desk structure
└── types/                 # TypeScript types
```

## 🎨 Customization

### Design Tokens
Edit `src/app/globals.css` CSS custom properties:

```css
:root {
  --primary: 25 25% 12%;        /* Near-black */
  --accent: 35 85% 45%;         /* Warm amber */
  --editorial-red: 0 75% 50%;
  --editorial-blue: 210 85% 45%;
  --editorial-green: 145 65% 40%;
  --editorial-amber: 40 95% 50%;
  --background: 40 20% 98%;     /* Warm off-white */
  /* ... */
}
```

### Typography
Configure in `tailwind.config.ts`:

```ts
fontFamily: {
  sans: ['var(--font-sans)', 'system-ui'],
  display: ['var(--font-display)', 'system-ui'],  // Playfair Display
  serif: ['var(--font-serif)', 'Georgia'],
  mono: ['var(--font-mono)', 'monospace'],
}
```

### Animation Timing
```ts
transitionTimingFunction: {
  'ease-editorial': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
}
```

## 📦 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
pnpm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables (Production)
```env
DATABASE_URL="postgresql://..."
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="..."
GITHUB_ID="..."
GITHUB_SECRET="..."
NEXT_PUBLIC_SANITY_PROJECT_ID="..."
SANITY_API_TOKEN="..."
```

### Sanity Studio Deployment
```bash
# Deploy studio to sanity.io hosting
npx sanity@latest deploy
# Studio available at: https://your-project.sanity.studio
```

## 🧪 Testing

```bash
# Type checking
pnpm typecheck

# Linting
pnpm lint

# Build verification
pnpm build
```

## 📚 Documentation

- [Design System](/docs/design-system)
- [Sanity Schema Guide](/docs/sanity-schema)
- [Deployment Guide](/docs/deployment)
- [Customization](/docs/customization)
- [Performance](/docs/performance)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- [Sanity.io](https://sanity.io/) — Real-time headless CMS
- [Next.js](https://nextjs.org/) — React framework
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS
- [Framer Motion](https://framer.com/motion/) — Animations
- [Lenis](https://lenis.studiofreight.com/) — Smooth scroll
- [Radix UI](https://www.radix-ui.com/) — Accessible primitives
- [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) — Editorial typography

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/Getsuga01/portfolio-cms/issues)
- **Discussions**: [GitHub Discussions](https://github.com/Getsuga01/portfolio-cms/discussions)
- **Email**: hello@getsuga01.dev

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/Getsuga01">Getsuga01</a>
</p>