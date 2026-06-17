# Arena Alencar Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, SEO-focused React + Vite + TypeScript + Tailwind CSS landing page for Arena Alencar.

**Architecture:** Create a new isolated app in `arena-alencar/`. Keep content in typed data modules and render it through focused React sections so rental options, infrastructure, gallery photos, contact links, and SEO text can be updated without changing layout code.

**Tech Stack:** React, Vite, TypeScript, Tailwind CSS, CSS animations with `prefers-reduced-motion`, Vitest or build-time TypeScript verification if available from the Vite template.

---

## File Structure

- Create `arena-alencar/package.json`: project scripts and dependencies.
- Create `arena-alencar/index.html`: SEO title, meta description, Open Graph tags, root element, and JSON-LD placeholder block.
- Create `arena-alencar/vite.config.ts`: Vite React config.
- Create `arena-alencar/tsconfig.json`, `arena-alencar/tsconfig.app.json`, `arena-alencar/tsconfig.node.json`: TypeScript configuration from the Vite React TS baseline.
- Create `arena-alencar/tailwind.config.ts`: Tailwind content paths and pink/black theme extension.
- Create `arena-alencar/postcss.config.js`: Tailwind and autoprefixer plugins.
- Create `arena-alencar/src/main.tsx`: React entrypoint.
- Create `arena-alencar/src/App.tsx`: page composition only.
- Create `arena-alencar/src/styles.css`: Tailwind directives, base styles, animation keyframes, and reduced-motion behavior.
- Create `arena-alencar/src/content/site.ts`: typed content, contact constants, gallery placeholders, SEO/local copy.
- Create `arena-alencar/src/components/Header.tsx`: sticky header and anchor navigation.
- Create `arena-alencar/src/components/Hero.tsx`: location-led hero, CTAs, and quick rental cards.
- Create `arena-alencar/src/components/RentalOptions.tsx`: rental format cards without prices.
- Create `arena-alencar/src/components/PhotoGallery.tsx`: real-photo-ready gallery with placeholders and alt text.
- Create `arena-alencar/src/components/Infrastructure.tsx`: compact feature grid.
- Create `arena-alencar/src/components/SportsSection.tsx`: SEO-friendly sports blocks.
- Create `arena-alencar/src/components/LocationContact.tsx`: address, contact CTAs, and map placeholder.
- Create `arena-alencar/src/components/FinalCTA.tsx`: final conversion band.
- Create `arena-alencar/src/components/SectionHeading.tsx`: shared section label/title/description pattern.
- Create `arena-alencar/src/components/CTAButton.tsx`: shared anchor button variants.
- Create `arena-alencar/src/assets/gallery/.gitkeep`: placeholder directory for real images.

## Task 1: Scaffold The Vite App

**Files:**
- Create: `arena-alencar/package.json`
- Create: `arena-alencar/index.html`
- Create: `arena-alencar/vite.config.ts`
- Create: `arena-alencar/tsconfig.json`
- Create: `arena-alencar/tsconfig.app.json`
- Create: `arena-alencar/tsconfig.node.json`
- Create: `arena-alencar/tailwind.config.ts`
- Create: `arena-alencar/postcss.config.js`
- Create: `arena-alencar/src/main.tsx`
- Create: `arena-alencar/src/App.tsx`
- Create: `arena-alencar/src/styles.css`

- [ ] **Step 1: Create the project files**

Create `arena-alencar/package.json`:

```json
{
  "name": "arena-alencar",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@vitejs/plugin-react": "latest",
    "vite": "latest",
    "typescript": "latest",
    "react": "latest",
    "react-dom": "latest",
    "tailwindcss": "latest",
    "postcss": "latest",
    "autoprefixer": "latest"
  },
  "devDependencies": {}
}
```

Create `arena-alencar/vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
```

Create `arena-alencar/tsconfig.json`:

```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

Create `arena-alencar/tsconfig.app.json`:

```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"]
}
```

Create `arena-alencar/tsconfig.node.json`:

```json
{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.node.tsbuildinfo",
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "Node",
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "noEmit": true
  },
  "include": ["vite.config.ts", "tailwind.config.ts"]
}
```

Create `arena-alencar/tailwind.config.ts`:

```ts
import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        arena: {
          black: "#050505",
          charcoal: "#101010",
          graphite: "#191919",
          pink: "#ff1f8f",
          pinkSoft: "#ff62b3",
          sand: "#f3efe7"
        }
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 31, 143, 0.28)"
      }
    }
  },
  plugins: []
} satisfies Config;
```

Create `arena-alencar/postcss.config.js`:

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

Create `arena-alencar/src/main.tsx`:

```tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

Create `arena-alencar/src/App.tsx`:

```tsx
export default function App() {
  return (
    <main className="min-h-screen bg-arena-black text-white">
      <h1 className="sr-only">Arena Alencar - aluguel de quadra de areia em Sucatinga, Beberibe</h1>
    </main>
  );
}
```

Create `arena-alencar/src/styles.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: #050505;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
  background: #050505;
}

* {
  box-sizing: border-box;
}
```

Create `arena-alencar/index.html`:

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Arena Alencar | Aluguel de Quadra de Areia em Sucatinga, Beberibe</title>
    <meta
      name="description"
      content="Arena Alencar em Sucatinga, Beberibe - CE. Aluguel de quadra de areia por hora, pacotes e day use para Beach Tennis, Volei de Praia e Futevolei."
    />
    <meta property="og:title" content="Arena Alencar | Quadras de areia em Beberibe" />
    <meta
      property="og:description"
      content="Consulte horarios, pacotes e day use para jogar Beach Tennis, Volei de Praia e Futevolei em Sucatinga, Beberibe - CE."
    />
    <meta property="og:type" content="website" />
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "SportsActivityLocation",
        "name": "Arena Alencar",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Beberibe",
          "addressRegion": "CE",
          "postalCode": "62840-000",
          "addressCountry": "BR",
          "streetAddress": "Sucatinga"
        },
        "sport": ["Beach Tennis", "Volei de Praia", "Futevolei"]
      }
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 2: Install dependencies**

Run:

```bash
cd arena-alencar
npm install
```

Expected: `node_modules` and `package-lock.json` are created.

- [ ] **Step 3: Build the empty shell**

Run:

```bash
cd arena-alencar
npm run build
```

Expected: TypeScript and Vite complete successfully and create `dist/`.

- [ ] **Step 4: Commit**

```bash
git add arena-alencar docs/superpowers/plans/2026-06-17-arena-alencar-landing-page.md
git commit -m "chore: scaffold Arena Alencar landing app"
```

## Task 2: Add Typed Site Content And Shared UI

**Files:**
- Create: `arena-alencar/src/content/site.ts`
- Create: `arena-alencar/src/components/CTAButton.tsx`
- Create: `arena-alencar/src/components/SectionHeading.tsx`
- Modify: `arena-alencar/src/App.tsx`

- [ ] **Step 1: Add typed content**

Create `arena-alencar/src/content/site.ts`:

```ts
export const contact = {
  whatsappUrl: "https://wa.me/5500000000000?text=Ol%C3%A1%2C%20quero%20consultar%20hor%C3%A1rios%20da%20Arena%20Alencar",
  instagramUrl: "https://www.instagram.com/arenaalencar",
  address: "Sucatinga, Beberibe - CE, 62840-000",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Sucatinga%2C%20Beberibe%20CE%2062840-000"
} as const;

export const navItems = [
  { label: "Aluguel", href: "#aluguel" },
  { label: "Fotos", href: "#fotos" },
  { label: "Estrutura", href: "#estrutura" },
  { label: "Esportes", href: "#esportes" },
  { label: "Localizacao", href: "#localizacao" },
  { label: "Contato", href: "#contato" }
] as const;

export const rentalOptions = [
  {
    title: "Aluguel por hora",
    description: "Reserve a quadra conforme sua rotina e consulte os horarios disponiveis pelo WhatsApp.",
    highlight: "Avulso"
  },
  {
    title: "Pacotes",
    description: "Ideal para grupos, treinos recorrentes e quem quer manter a semana ativa na areia.",
    highlight: "Grupos"
  },
  {
    title: "Day use",
    description: "Uma opcao para aproveitar a Arena Alencar por mais tempo com amigos e familia.",
    highlight: "Experiencia"
  }
] as const;

export const galleryImages = [
  {
    src: "",
    alt: "Jogadores em partida de Beach Tennis na Arena Alencar em Sucatinga",
    label: "Beach Tennis"
  },
  {
    src: "",
    alt: "Grupo jogando em quadra de areia na Arena Alencar em Beberibe",
    label: "Jogo entre amigos"
  },
  {
    src: "",
    alt: "Quadra de areia iluminada para jogo noturno na Arena Alencar",
    label: "Noite na arena"
  }
] as const;

export const infrastructureItems = [
  "Estacionamento",
  "Iluminacao noturna",
  "Bola",
  "Rede",
  "Marcacoes"
] as const;

export const sports = [
  {
    title: "Beach Tennis",
    description: "Jogue Beach Tennis em Sucatinga com estrutura pronta para partidas avulsas, grupos e treinos na areia."
  },
  {
    title: "Volei de Praia",
    description: "A Arena Alencar recebe quem procura Volei de Praia em Beberibe com rede, bola e marcacoes preparadas."
  },
  {
    title: "Futevolei",
    description: "Reserve sua quadra de areia para Futevolei em Sucatinga e consulte pacotes para jogar com frequencia."
  }
] as const;
```

- [ ] **Step 2: Add shared CTA button**

Create `arena-alencar/src/components/CTAButton.tsx`:

```tsx
type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark";
  className?: string;
};

const variants = {
  primary: "bg-arena-pink text-white shadow-glow hover:-translate-y-0.5 hover:bg-arena-pinkSoft",
  secondary: "border border-white/15 bg-white/5 text-white hover:-translate-y-0.5 hover:border-arena-pink/70",
  dark: "bg-arena-black text-white hover:-translate-y-0.5 hover:bg-arena-graphite"
};

export function CTAButton({ href, children, variant = "primary", className = "" }: CTAButtonProps) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className={`inline-flex min-h-11 items-center justify-center rounded-md px-5 py-3 text-sm font-bold transition duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
```

- [ ] **Step 3: Add shared section heading**

Create `arena-alencar/src/components/SectionHeading.tsx`:

```tsx
type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-arena-pink">{eyebrow}</p>
      <h2 className="text-3xl font-black leading-tight text-white sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-white/70">{description}</p> : null}
    </div>
  );
}
```

- [ ] **Step 4: Wire content smoke check**

Modify `arena-alencar/src/App.tsx`:

```tsx
import { contact } from "./content/site";
import { CTAButton } from "./components/CTAButton";

export default function App() {
  return (
    <main className="min-h-screen bg-arena-black p-8 text-white">
      <h1 className="text-4xl font-black">Arena Alencar</h1>
      <p className="mt-3 text-white/70">{contact.address}</p>
      <CTAButton href={contact.whatsappUrl} className="mt-6">
        Consultar horarios no WhatsApp
      </CTAButton>
    </main>
  );
}
```

- [ ] **Step 5: Build**

Run:

```bash
cd arena-alencar
npm run build
```

Expected: build succeeds.

- [ ] **Step 6: Commit**

```bash
git add arena-alencar/src
git commit -m "feat: add Arena Alencar content model"
```

## Task 3: Implement Header And Hero

**Files:**
- Create: `arena-alencar/src/components/Header.tsx`
- Create: `arena-alencar/src/components/Hero.tsx`
- Modify: `arena-alencar/src/App.tsx`
- Modify: `arena-alencar/src/styles.css`

- [ ] **Step 1: Add animation utilities**

Append to `arena-alencar/src/styles.css`:

```css
@keyframes rise-in {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse-line {
  0%, 100% {
    opacity: 0.35;
    transform: translateX(0);
  }
  50% {
    opacity: 0.8;
    transform: translateX(12px);
  }
}

.animate-rise {
  animation: rise-in 680ms ease both;
}

.animate-rise-delay-1 {
  animation: rise-in 680ms ease 120ms both;
}

.animate-rise-delay-2 {
  animation: rise-in 680ms ease 220ms both;
}

.motion-line {
  animation: pulse-line 2.4s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
```

- [ ] **Step 2: Create the header**

Create `arena-alencar/src/components/Header.tsx`:

```tsx
import { contact, navItems } from "../content/site";
import { CTAButton } from "./CTAButton";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-arena-black/88 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="text-lg font-black uppercase text-white">
          Arena <span className="text-arena-pink">Alencar</span>
        </a>
        <nav className="hidden items-center gap-5 text-sm font-semibold text-white/70 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-arena-pink">
              {item.label}
            </a>
          ))}
        </nav>
        <CTAButton href={contact.whatsappUrl} className="px-4 py-2 text-xs sm:text-sm">
          WhatsApp
        </CTAButton>
      </div>
    </header>
  );
}
```

- [ ] **Step 3: Create the hero**

Create `arena-alencar/src/components/Hero.tsx`:

```tsx
import { contact, rentalOptions } from "../content/site";
import { CTAButton } from "./CTAButton";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-arena-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,31,143,0.25),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.06),transparent_35%)]" />
      <div className="motion-line absolute right-8 top-24 hidden text-8xl font-black text-arena-pink/20 sm:block">
        ///
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        <div className="flex flex-col justify-center">
          <p className="animate-rise inline-flex w-fit rounded-full border border-arena-pink/50 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-arena-pink">
            Sucatinga, Beberibe - CE
          </p>
          <h1 className="animate-rise-delay-1 mt-6 max-w-4xl text-5xl font-black leading-none text-white sm:text-6xl lg:text-7xl">
            Alugue quadras de areia para jogar hoje
          </h1>
          <p className="animate-rise-delay-2 mt-6 max-w-2xl text-lg leading-8 text-white/72">
            Beach Tennis, Volei de Praia e Futevolei com estrutura pronta para jogos por hora, pacotes e day use na Arena Alencar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTAButton href={contact.whatsappUrl}>Consultar horarios no WhatsApp</CTAButton>
            <CTAButton href={contact.instagramUrl} variant="secondary">
              Ver Instagram
            </CTAButton>
          </div>
        </div>
        <div id="aluguel" className="grid content-center gap-4">
          {rentalOptions.map((option, index) => (
            <article
              key={option.title}
              className={`rounded-lg border border-white/10 bg-white/[0.06] p-6 shadow-2xl transition duration-300 hover:-translate-y-1 hover:border-arena-pink/60 hover:shadow-glow ${index === 0 ? "bg-arena-pink text-white" : ""}`}
            >
              <p className={`text-xs font-black uppercase tracking-[0.2em] ${index === 0 ? "text-white/75" : "text-arena-pink"}`}>
                {option.highlight}
              </p>
              <h2 className="mt-3 text-2xl font-black">{option.title}</h2>
              <p className={`mt-2 leading-7 ${index === 0 ? "text-white/85" : "text-white/68"}`}>{option.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Compose header and hero**

Modify `arena-alencar/src/App.tsx`:

```tsx
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";

export default function App() {
  return (
    <main className="min-h-screen bg-arena-black text-white">
      <Header />
      <Hero />
    </main>
  );
}
```

- [ ] **Step 5: Build**

Run:

```bash
cd arena-alencar
npm run build
```

Expected: build succeeds.

- [ ] **Step 6: Commit**

```bash
git add arena-alencar/src
git commit -m "feat: add header and hero"
```

## Task 4: Implement Rental Options And Real Photo Gallery

**Files:**
- Create: `arena-alencar/src/components/RentalOptions.tsx`
- Create: `arena-alencar/src/components/PhotoGallery.tsx`
- Create: `arena-alencar/src/assets/gallery/.gitkeep`
- Modify: `arena-alencar/src/App.tsx`

- [ ] **Step 1: Create rental options section**

Create `arena-alencar/src/components/RentalOptions.tsx`:

```tsx
import { contact, rentalOptions } from "../content/site";
import { CTAButton } from "./CTAButton";
import { SectionHeading } from "./SectionHeading";

export function RentalOptions() {
  return (
    <section className="bg-arena-charcoal px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Aluguel"
          title="Escolha o formato ideal para jogar na areia"
          description="Sem valores fixos publicados por enquanto: consulte horarios, pacotes e disponibilidade diretamente pelo WhatsApp."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {rentalOptions.map((option) => (
            <article key={option.title} className="rounded-lg border border-white/10 bg-arena-black p-6 transition duration-300 hover:-translate-y-1 hover:border-arena-pink/60">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-arena-pink">{option.highlight}</p>
              <h3 className="mt-4 text-2xl font-black text-white">{option.title}</h3>
              <p className="mt-3 min-h-24 leading-7 text-white/68">{option.description}</p>
              <CTAButton href={contact.whatsappUrl} variant="secondary" className="mt-6 w-full">
                Consultar valores
              </CTAButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create photo gallery**

Create `arena-alencar/src/assets/gallery/.gitkeep` as an empty file.

Create `arena-alencar/src/components/PhotoGallery.tsx`:

```tsx
import { galleryImages } from "../content/site";
import { SectionHeading } from "./SectionHeading";

export function PhotoGallery() {
  return (
    <section id="fotos" className="bg-arena-black px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Fotos reais"
            title="Jogos, grupos e energia da Arena Alencar"
            description="A galeria esta pronta para receber fotos reais de partidas na arena. Enquanto isso, os blocos indicam os espacos das imagens finais."
          />
          <p className="max-w-sm text-sm leading-6 text-white/55">
            Substitua os placeholders por imagens em `src/assets/gallery` para mostrar Beach Tennis, Volei de Praia e Futevolei na Arena.
          </p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr]">
          {galleryImages.map((image, index) => (
            <figure
              key={image.alt}
              className={`group min-h-64 overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-white/10 via-arena-graphite to-arena-pink/60 p-5 ${index === 0 ? "lg:min-h-96" : ""}`}
            >
              {image.src ? (
                <img src={image.src} alt={image.alt} className="h-full w-full rounded-md object-cover transition duration-500 group-hover:scale-105" />
              ) : (
                <div className="flex h-full min-h-56 items-center justify-center rounded-md border border-dashed border-white/20 bg-black/20 text-center text-sm font-bold uppercase tracking-[0.2em] text-white/70">
                  {image.label}
                </div>
              )}
              <figcaption className="mt-4 text-sm text-white/65">{image.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Add sections to app**

Modify `arena-alencar/src/App.tsx`:

```tsx
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { PhotoGallery } from "./components/PhotoGallery";
import { RentalOptions } from "./components/RentalOptions";

export default function App() {
  return (
    <main className="min-h-screen bg-arena-black text-white">
      <Header />
      <Hero />
      <RentalOptions />
      <PhotoGallery />
    </main>
  );
}
```

- [ ] **Step 4: Build**

Run:

```bash
cd arena-alencar
npm run build
```

Expected: build succeeds.

- [ ] **Step 5: Commit**

```bash
git add arena-alencar/src
git commit -m "feat: add rental options and gallery"
```

## Task 5: Implement Infrastructure, Sports, Location, And Final CTA

**Files:**
- Create: `arena-alencar/src/components/Infrastructure.tsx`
- Create: `arena-alencar/src/components/SportsSection.tsx`
- Create: `arena-alencar/src/components/LocationContact.tsx`
- Create: `arena-alencar/src/components/FinalCTA.tsx`
- Modify: `arena-alencar/src/App.tsx`

- [ ] **Step 1: Create infrastructure section**

Create `arena-alencar/src/components/Infrastructure.tsx`:

```tsx
import { infrastructureItems } from "../content/site";
import { SectionHeading } from "./SectionHeading";

export function Infrastructure() {
  return (
    <section id="estrutura" className="bg-arena-sand px-4 py-16 text-arena-black sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="[&_h2]:text-arena-black [&_p]:text-arena-black/65">
          <SectionHeading
            eyebrow="Estrutura"
            title="Tudo pronto para voce chegar e jogar"
            description="A Arena Alencar oferece uma base pratica para jogos de areia durante o dia ou a noite."
          />
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {infrastructureItems.map((item, index) => (
            <article key={item} className="rounded-lg bg-white p-5 shadow-sm">
              <p className="text-3xl font-black text-arena-pink">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-5 text-lg font-black">{item}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create sports section**

Create `arena-alencar/src/components/SportsSection.tsx`:

```tsx
import { sports } from "../content/site";
import { SectionHeading } from "./SectionHeading";

export function SportsSection() {
  return (
    <section id="esportes" className="bg-arena-black px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Esportes"
          title="Beach Tennis, Volei de Praia e Futevolei em Beberibe"
          description="Conteudo pensado para quem procura uma arena de areia em Sucatinga para jogar, treinar ou reunir amigos."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {sports.map((sport) => (
            <article key={sport.title} className="rounded-lg border border-white/10 bg-white/[0.05] p-6">
              <h3 className="text-2xl font-black text-white">{sport.title}</h3>
              <p className="mt-4 leading-7 text-white/68">{sport.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create location and contact section**

Create `arena-alencar/src/components/LocationContact.tsx`:

```tsx
import { contact } from "../content/site";
import { CTAButton } from "./CTAButton";
import { SectionHeading } from "./SectionHeading";

export function LocationContact() {
  return (
    <section id="localizacao" className="bg-arena-charcoal px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Localizacao"
            title="Arena Alencar em Sucatinga, Beberibe - CE"
            description="Consulte horarios pelo WhatsApp e acompanhe novidades, jogos e registros da arena pelo Instagram."
          />
          <address className="mt-8 not-italic text-lg font-bold text-white">{contact.address}</address>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTAButton href={contact.whatsappUrl}>Chamar no WhatsApp</CTAButton>
            <CTAButton href={contact.instagramUrl} variant="secondary">Abrir Instagram</CTAButton>
          </div>
        </div>
        <a
          href={contact.mapUrl}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-80 items-center justify-center rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(255,31,143,0.28),rgba(255,255,255,0.06))] p-8 text-center transition hover:border-arena-pink/70"
        >
          <span className="max-w-sm text-xl font-black text-white">
            Ver localizacao de Sucatinga, Beberibe - CE no mapa
          </span>
        </a>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create final CTA**

Create `arena-alencar/src/components/FinalCTA.tsx`:

```tsx
import { contact } from "../content/site";
import { CTAButton } from "./CTAButton";

export function FinalCTA() {
  return (
    <section id="contato" className="bg-arena-pink px-4 py-16 text-center text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-white/75">Contato</p>
        <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">Quer jogar na Arena Alencar?</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/86">
          Chame no WhatsApp para consultar valores, horarios, pacotes e day use para sua proxima partida na areia.
        </p>
        <CTAButton href={contact.whatsappUrl} variant="dark" className="mt-8">
          Falar no WhatsApp
        </CTAButton>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Compose full page**

Modify `arena-alencar/src/App.tsx`:

```tsx
import { FinalCTA } from "./components/FinalCTA";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Infrastructure } from "./components/Infrastructure";
import { LocationContact } from "./components/LocationContact";
import { PhotoGallery } from "./components/PhotoGallery";
import { RentalOptions } from "./components/RentalOptions";
import { SportsSection } from "./components/SportsSection";

export default function App() {
  return (
    <main className="min-h-screen bg-arena-black text-white">
      <Header />
      <Hero />
      <RentalOptions />
      <PhotoGallery />
      <Infrastructure />
      <SportsSection />
      <LocationContact />
      <FinalCTA />
    </main>
  );
}
```

- [ ] **Step 6: Build**

Run:

```bash
cd arena-alencar
npm run build
```

Expected: build succeeds.

- [ ] **Step 7: Commit**

```bash
git add arena-alencar/src
git commit -m "feat: complete Arena Alencar landing sections"
```

## Task 6: Final Responsiveness, SEO, And Local Verification

**Files:**
- Modify: `arena-alencar/index.html`
- Modify: `arena-alencar/src/styles.css`
- Modify: any component file that shows overlap or poor responsive layout during verification.

- [ ] **Step 1: Check for forbidden fixed pricing**

Run:

```bash
rg -n "R\\$|preco|preço|[0-9]+,[0-9]{2}" arena-alencar/src arena-alencar/index.html
```

Expected: no fixed prices are present. The word `preco`/`preço` should not appear unless it is in a sentence explaining that values are consulted by WhatsApp.

- [ ] **Step 2: Build production bundle**

Run:

```bash
cd arena-alencar
npm run build
```

Expected: TypeScript and Vite build succeed.

- [ ] **Step 3: Start local dev server**

Run:

```bash
cd arena-alencar
npm run dev -- --host 127.0.0.1
```

Expected: Vite prints a local URL, usually `http://127.0.0.1:5173/`.

- [ ] **Step 4: Inspect desktop and mobile**

Open the local URL and check:

- Desktop width around 1440px: no text overlap, header readable, hero CTAs visible, gallery grid balanced.
- Mobile width around 390px: header does not crowd content, hero headline wraps cleanly, buttons fit, cards do not overflow.
- Motion is visible but does not block reading.
- The real photo section clearly communicates where real photos will go.

- [ ] **Step 5: Apply targeted responsive fixes if needed**

If mobile header navigation is too crowded, keep only the brand and WhatsApp CTA visible on small screens. If any card text overflows, reduce fixed height assumptions and use natural content height.

- [ ] **Step 6: Commit final polish**

```bash
git add arena-alencar
git commit -m "fix: polish landing page responsiveness and SEO"
```

## Self-Review

- Spec coverage: The plan covers the React/Vite/TypeScript/Tailwind stack, local SEO, WhatsApp and Instagram CTAs, no invented prices, rental cards, real-photo-ready gallery, infrastructure, sports content, location/contact, final CTA, animation, reduced-motion, and build verification.
- Placeholder scan: Placeholders are limited to intentional replacement constants for WhatsApp, Instagram, gallery images, and map URL. There are no incomplete implementation steps.
- Type consistency: Component names and content exports are consistent across tasks.
