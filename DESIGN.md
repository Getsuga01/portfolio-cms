# DESIGN.md — learn-interactive

> **Style chosen:** AI‑Native UI (from `Spikesix/32-ui-design-styles` + `ui-ux-pro-max` UI/UX Pro Max)
> **Primary reference:** `ui-design-styles` live specimens, `32-ui-design-styles` style-index.md
> **Generated:** 2026-12-20 via `ui-ux-pro-max` skill + web research

---

## 🧱 Pattern
**Product Demo + Features**
- Use an interactive demo only when it explains value better than static media.
- Provide captions, transcript, visible play/pause controls, and a non‑video fallback.
- Do not autoplay under reduced motion. Pause media when offscreen or hidden.

### Sections (in order)
1. Hero
2. Product video/mockup (center)
3. Feature breakdown per section
4. Comparison (optional)
5. CTA

## 🎨 Style — AI‑Native UI
- **Keywords:** Chatbot, conversational, voice, assistant, agentic, ambient, minimal chrome, streaming text, AI interactions.
- **Mode support:** Light + Dark
- **Best for:** AI products, chatbots, voice assistants, copilots, AI‑powered tools.
- **Performance:** cost:low | drivers:none
- **Accessibility risk:** low — requires contrast‑text‑4.5, keyboard, visible focus, reduced‑motion.

### CSS Tokens (Tailwind‑ready)
```css
:root {
  --color-primary: #7C3AED;     /* AI purple */
  --color-on-primary: #FFFFFF;
  --color-secondary: #A78BFA;
  --color-on-secondary: #0F172A;
  --color-accent: #0891B2;      /* cyan */
  --color-on-accent: #000000;
  --color-background: #FAF5FF;
  --color-foreground: #1E1B4B;
  --color-card: #FFFFFF;
  --color-card-foreground: #1E1B4B;
  --color-muted: #ECEEF9;
  --color-muted-foreground: #475569;
  --color-border: #DDD6FE;
  --color-destructive: #DC2626;
  --color-on-destructive: #FFFFFF;
  --color-ring: #7C3AED;
}
```

### Font Pairing (Google Fonts)
- **Inter** – flat, clean, system, bold, geometric, cross‑platform.
- **Import:**
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
  ```

### Key Effects (GSAP Motion)
- **Stagger list (Standard):** trigger on load or scroll, 300‑450 ms, `back.out(1.4)` easing.
  ```js
  gsap.from('.grid-item', {
    opacity: 0, scale: 0.92, y: 16, duration: 0.4,
    stagger: { each: 0.06, from: 'start', grid: 'auto' },
    ease: 'back.out(1.4)'
  })
  ```
- **Additional:** typing indicators (3‑dot pulse), streaming text animations, pulse animations, context cards, smooth reveals.

### ⚠️ AVOID
- Heavy chrome + slow response feedback.

### ✅ Pre‑Delivery Checklist
- [ ] No emojis as icons (use SVG: Heroicons/Lucide)
- [ ] cursor‑pointer on all clickable elements
- [ ] Hover states with smooth transitions (150‑300 ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard nav
- [ ] prefers‑reduced‑motion respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] Media controls (play/pause) visible; non‑video fallback available

---

# DESIGN.md — portfolio-cms

> **Style chosen:** Swiss Modernism 2.0 (from `Spikesix/32-ui-design-styles` + `ui-ux-pro-max` UI/UX Pro Max)
> **Primary reference:** `ui-design-styles` live specimens, `web-stylebook` grid patterns
> **Generated:** 2026-12-20 via `ui-ux-pro-max` skill + web research

---

## 🧱 Pattern
**Scroll‑Triggered Storytelling**
- Keep the narrative understandable without scroll‑driven effects.
- Use a progress indicator.
- Mobile: simplify animations. Keep DOM reading order complete; disable parallax and scroll‑scrub under reduced motion. Pause scroll animation when offscreen or hidden and render each chapter in its final readable state under reduced motion.

### Sections (in order)
1. Intro hook
2. Chapter 1 (problem)
3. Chapter 2 (journey)
4. Chapter 3 (solution)
5. Climax CTA

## 🎨 Style — Swiss Modernism 2.0
- **Keywords:** Grid system, Helvetica, modular, asymmetric, international style, rational, clean, mathematical spacing.
- **Mode support:** Light + Dark
- **Best for:** Corporate sites, architecture, editorial, SaaS, museums, professional services, documentation.
- **Performance:** cost:low | drivers:none
- **Accessibility risk:** low — requires contrast‑text‑4.5, keyboard, visible focus, reduced‑motion.

### CSS Tokens (Tailwind‑ready)
```css
:root {
  --color-primary: #18181B;     /* editorial black */
  --color-on-primary: #FFFFFF;
  --color-secondary: #3F3F46;
  --color-on-secondary: #FFFFFF;
  --color-accent: #EC4899;      /* pink */
  --color-on-accent: #000000;
  --color-background: #FAFAFA;
  --color-foreground: #09090B;
  --color-card: #FFFFFF;
  --color-card-foreground: #09090B;
  --color-muted: #E8ECF0;
  --color-muted-foreground: #475569;
  --color-border: #E4E4E7;
  --color-destructive: #DC2626;
  --color-on-destructive: #FFFFFF;
  --color-ring: #18181B;
}
```

### Font Pairing (Google Fonts)
- **Libre Bodoni** – magazine, editorial, publishing, refined, journalism, print.
- **Public Sans** – utility, clean.
- **Import:**
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Libre+Bodoni:wght@400;500;600;700&family=Public+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  ```

### Key Effects (GSAP Motion) — IMPLEMENTADO
- **Grid‑based stagger:** `useStaggerReveal` hook em `src/lib/gsap.ts` com `back.out(1.4)`, `grid: 'auto'`, duração 0.5s, stagger 0.06s/0.08s.
  - Aplicado a: featured project cards (`featured-projects.tsx`), skill category cards (`skills.tsx`).
  - Disparo via `ScrollTrigger` (entrada no viewport), `once: true`.
- **Reveal on mount:** `useRevealOnMount` hook para cabeçalhos de seção.
- **Limpeza:** `GSAPProvider` em `layout.tsx` chama `useCleanupGSAP` ao desmontar.
- **Reduce‑motion:** CSS `@media (prefers-reduced-motion: reduce)` já presente em `globals.css`.

## 🚀 Melhorias de Domínio de UI/UX — IMPLEMENTADO

### 1. Hero Section (Editorial)
- Tipografia **Libre Bodoni** (serif) para headlines, **Inter/Public Sans** para body
- Regras editoriais (linhas horizontais) nas esquinas superior-esquerda e inferior-direita
- Sublinhado decorativo no título principal (`bg-primary/30`)
- Badge de disponibilidade com estilo pill
- Animação de entrada coordenada com GSAP (easing editorial [0.25, 0.46, 0.45, 0.94])
- Orbs de brilho sutil (blur-3xl) com cores editorial

### 2. Cards de Projeto
- `border-2` com `border-border` default, `hover:border-primary/50`
- Sombra editorial (`shadow-editorial`) via `card-editorial`
- Tipografia serif para títulos de projeto
- Tags com `border border-border/50` e estados de hover
- Métricas com `border-r` entre colunas (última sem borda)
- Links Demo/Code com `focus-ring` e `hover:border-primary/50`
- Badges de categoria e Featured com borda sutil

### 3. Cards de Skill (Categoria)
- `border-2` com `border-border` default, `hover:border-primary/50`
- Elevação sutil no hover (`hover:-translate-y-1`)
- Tipografia serif para nomes de categoria
- Ícones com `border border-border/50` ao redor
- Barras de progresso com `border border-border/50`
- Labels de anos com `uppercase tracking-wider`

### 4. CTA Section
- Linhas decorativas nas bordas
- Botões com estados hover/focus completos
- Links sociais com `focus-ring`

### 5. Estados de Loading (`src/components/ui/skeleton.tsx`)
- `Skeleton`, `SkeletonText`, `SkeletonAvatar`, `SkeletonButton`, `SkeletonCard`

### 6. Micro-interações Globais (`globals.css`)
- `.focus-ring`, `.hover-lift`, `.hover-scale`

### 7. Acessibilidade
- `prefers-reduced-motion` respeitado
- Estados de foco visíveis em todos os elementos interativos
- Contraste mínimo 4.5:1
- Navegação por teclado

### ✅ Build Status
- TypeScript: ✅ zero erros
- Next.js build: ✅ sucesso (static prerender)

---