# Arena Alencar Landing Page Design

## Objective

Build a modern, energetic landing page for Arena Alencar, a sand sports arena in Sucatinga, Beberibe - CE, 62840-000. The page must help people find the arena through local SEO and convert visitors into rental inquiries through WhatsApp and Instagram.

## Audience

The primary audience is people searching for sand court rental in Sucatinga, Beberibe, and nearby areas. They may be interested in Beach Tennis, Volei de Praia, or Futevolei and need quick answers about rental formats, structure, location, and how to book.

## Positioning

Use a conversion-first direction with strong local SEO:

- Main keyword theme: aluguel de quadra de areia em Sucatinga, Beberibe - CE.
- Supporting terms: Beach Tennis em Beberibe, Volei de Praia em Beberibe, Futevolei em Beberibe, arena de areia em Sucatinga.
- Tone: direct, energetic, local, and practical.
- Visual style: black and pink as the primary colors, with high contrast, sport-like motion, and clean sections.

## Technology

Create a frontend application with:

- React.
- Vite.
- TypeScript.
- Tailwind CSS for all styling.

No backend is required. Contact actions should link to WhatsApp and Instagram. Values and schedules are not defined yet, so pricing content must use inquiry-based calls to action instead of invented prices.

## Page Structure

### Header

The header should include:

- Arena Alencar brand text.
- Navigation anchors for Aluguel, Fotos, Estrutura, Esportes, Localizacao, and Contato.
- Primary WhatsApp button.

The header may be sticky on desktop and mobile if it does not take too much viewport space.

### Hero

The hero should be conversion-focused and local:

- Location badge: Sucatinga, Beberibe - CE.
- Main headline: a direct message about renting sand courts, for example "Alugue quadras de areia para jogar hoje".
- Supporting copy mentioning Beach Tennis, Volei de Praia, and Futevolei.
- Primary CTA: "Consultar horarios no WhatsApp".
- Secondary CTA: "Ver Instagram".
- Quick plan cards: aluguel por hora, pacotes, and day use.

The hero should feel energetic through motion, angled accents, and high-contrast pink highlights, while keeping the rental information easy to scan.

### Rental Options

Show the rental formats without fixed prices:

- Aluguel por hora: for avulso scheduling.
- Pacotes: for groups or recurring play.
- Day use: for longer use of the arena.

Each card should end with a WhatsApp inquiry CTA such as "Consultar valores".

### Real Photos

Add a dedicated section for real photos of games at Arena Alencar. The section should sit shortly after the hero/rental area so the page builds trust early.

The first implementation can use local image placeholders if real photos are not available yet, but the structure must be ready for real images. The section should support a grid or carousel-like layout and include descriptive alt text for SEO and accessibility.

### Infrastructure

Highlight the confirmed infrastructure:

- Estacionamento.
- Iluminacao noturna.
- Bola.
- Rede.
- Marcacoes.

This should be a compact, scannable section with icons or concise feature cards.

### Sports

Create SEO-friendly content blocks for:

- Beach Tennis.
- Volei de Praia.
- Futevolei.

Each block should explain that the arena supports the sport and should naturally include local search terms where appropriate.

### Location And Contact

Include:

- Address text: Sucatinga, Beberibe - CE, 62840-000.
- WhatsApp CTA.
- Instagram CTA.
- Embedded map or map link if exact map URL is available. If it is not available, use a clear location block prepared for later map insertion.

### Final CTA

End with a strong conversion section:

- Message: "Quer jogar na Arena Alencar?"
- Supporting text asking visitors to contact WhatsApp to check values, schedules, packages, and day use.
- Primary WhatsApp button.

## Motion And Interaction

Use animation to communicate energy and movement, but keep performance and accessibility in mind:

- Hero elements can enter with staggered fade/slide animations.
- Rental cards can have subtle hover movement and pink glow.
- Section headings can reveal as they enter the viewport.
- Angled pink accents or line motifs can suggest speed and sport.
- Respect `prefers-reduced-motion` by reducing or disabling nonessential animations.

Animations should not block content reading, create layout shift, or make the page feel heavy.

## SEO Requirements

The page should include:

- A strong `title` focused on local search.
- Meta description mentioning Arena Alencar, Sucatinga, Beberibe - CE, rental by hour, packages, day use, and sand sports.
- Semantic headings in a logical order.
- Descriptive alt text for real photos.
- Local business structured data in JSON-LD if enough business details are available. If phone/URL/socials are placeholders, structure the code so real data can be inserted later.
- Content that uses local keywords naturally, not repetitive keyword stuffing.

## Components

Use small React components with clear responsibilities:

- `Header`.
- `Hero`.
- `RentalOptions`.
- `PhotoGallery`.
- `Infrastructure`.
- `SportsSection`.
- `LocationContact`.
- `FinalCTA`.
- Shared button/link and section heading patterns if useful.

Keep data such as rental options, infrastructure items, sports, and gallery images in typed arrays so future updates are straightforward.

## Data And Assets

Initial content can use placeholder values for:

- WhatsApp URL.
- Instagram URL.
- Real image paths.
- Map URL.

Do not invent prices, phone numbers, social handles, or exact map coordinates. Use clearly named constants or data fields that can be replaced later.

## Testing And Verification

Verify:

- The app builds successfully.
- Tailwind styles are applied correctly.
- The page is responsive on mobile and desktop.
- CTA links point to placeholder constants instead of broken inline values.
- No fixed prices are shown.
- Basic SEO tags exist in the HTML head.
- Animation does not cause visible overlap or layout shift.

## Out Of Scope

- Online booking system.
- Payment flow.
- Admin panel.
- Dynamic schedule availability.
- Backend integrations.
