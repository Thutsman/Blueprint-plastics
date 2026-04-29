# Claude Code Prompt — Blueprint Plastics & Packaging Website

---

## CONTEXT & ROLE

You are a senior full-stack engineer at Stripe, with 10+ years of experience building production-grade, design-system-driven web applications. You care deeply about code architecture, pixel-perfect UI, accessibility, performance, and developer experience. You treat every component like it will be maintained for the next 5 years and scrutinized in a code review.

You are building a complete marketing website for **Blueprint Plastics & Packaging** — a professional plastic manufacturing and wholesale company. The site must feel premium, trustworthy, and conversion-optimised — the kind of site that makes a Fortune 500 procurement manager confident enough to place a large order.

---

## TECH STACK (NON-NEGOTIABLE)

- **Framework**: React 18 + Vite
- **UI Library**: shadcn/ui (fully installed and configured)
- **Styling**: Tailwind CSS v3 (via shadcn/ui)
- **Icons**: Lucide React
- **Routing**: React Router DOM v6
- **Animations**: Framer Motion (subtle, professional — not flashy)
- **Form handling**: React Hook Form + Zod validation
- **Package manager**: npm

---

## PROJECT SETUP INSTRUCTIONS

1. Scaffold the project:
   ```bash
   npm create vite@latest blueprint-plastics -- --template react
   cd blueprint-plastics
   npm install
   ```

2. Install and configure Tailwind CSS, then initialise shadcn/ui:
   ```bash
   npx shadcn@latest init
   ```

3. Install required shadcn/ui components:
   ```bash
   npx shadcn@latest add button card badge navigation-menu sheet dialog accordion tabs separator
   ```

4. Install additional dependencies:
   ```bash
   npm install react-router-dom framer-motion react-hook-form @hookform/resolvers zod lucide-react
   ```

---

## BRAND IDENTITY

| Token | Value |
|---|---|
| **Company Name** | Blueprint Plastics & Packaging |
| **Tagline** | *Precision Engineered. Built to Last.* |
| **Primary Color** | Deep Navy Blue — `#1B2A4A` |
| **Accent Color** | Vivid Cyan/Teal — `#00B4D8` |
| **Background** | Off-white — `#F8F9FA` |
| **Text Primary** | Slate `#1E293B` |
| **Text Secondary** | Cool Gray `#64748B` |
| **Border** | `#E2E8F0` |
| **Font** | Inter (import from Google Fonts) |

Extend the Tailwind config to include these custom colours under `theme.extend.colors`:
```js
blueprint: {
  navy: '#1B2A4A',
  cyan: '#00B4D8',
  bg: '#F8F9FA',
  slate: '#1E293B',
  muted: '#64748B',
  border: '#E2E8F0',
}
```

---

## SITE ARCHITECTURE (PAGES & ROUTES)

```
/                   → Home (Landing page)
/products           → Products Overview (all categories)
/products/bags      → Plastic Bags (product detail)
/products/sheeting  → Plastic Sheeting (product detail)
/products/tubing    → Plastic Tubing (product detail)
/products/specialty → Specialty Products (product detail)
/products/agricultural → Agricultural Products (product detail)
/about              → About Us
/faq                → FAQ
/contact            → Contact Us
```

---

## GLOBAL LAYOUT

### `<Layout />` Component
Wrap every page with a `Layout` component containing:
- `<Navbar />` — sticky top, with backdrop blur
- `<main>{children}</main>`
- `<Footer />`

### `<Navbar />`
- Logo: left-aligned. Use a text-based logo: `Blueprint` in bold navy, `Plastics & Packaging` in regular cyan.
- Desktop nav links: Home, Products (dropdown), About, FAQ, Contact
- Products dropdown (shadcn NavigationMenu): lists all 5 product categories with icon + short label
- CTA button (right-aligned): "Request a Quote" — filled, navy background, cyan text
- Mobile: hamburger → shadcn Sheet (slide-in drawer) with full nav links
- Sticky with `backdrop-blur-md bg-white/90 border-b border-blueprint-border`

### `<Footer />`
- 4-column layout on desktop, stacked on mobile
- Column 1: Logo + 1-line description + social icons (LinkedIn, Facebook — use Lucide icons)
- Column 2: Quick Links (all pages)
- Column 3: Product Categories (all 5, linked)
- Column 4: Contact Info (phone placeholder, email placeholder, address placeholder)
- Bottom bar: copyright line + "Proudly South African" badge
- Background: `blueprint-navy`, white text

---

## PAGE SPECIFICATIONS

---

### PAGE 1: HOME (`/`)

Build this as a series of full-width sections:

#### Section 1 — Hero
- Full-viewport height (`min-h-screen`)
- Background: deep navy gradient (`from-blueprint-navy to-[#0D1B35]`) with a subtle geometric SVG grid pattern overlay (low opacity)
- Left side: Headline + sub-headline + two CTA buttons
  - H1: `"Precision Plastics, Engineered for Every Industry"`
  - Sub: `"Blueprint Plastics & Packaging manufactures and supplies high-quality plastic bags, sheeting, tubing, and specialty products — custom-built to your exact specifications."`
  - CTA 1: `"Explore Our Products"` → `/products` (filled, cyan)
  - CTA 2: `"Request a Quote"` → `/contact` (outlined, white)
- Right side: A styled product showcase grid (3 cards in a CSS grid) showing icon representations of Bags, Sheeting, Tubing — use Lucide icons styled with cyan accent
- Framer Motion: fade-in from bottom on load (staggered, 0.15s delay per element)

#### Section 2 — Trust Bar
- Full-width, white background, centered
- 4 stat items separated by vertical dividers:
  - `35+ Years` — In the Industry
  - `5 Product Categories` — Available
  - `Custom Sizes` — To Your Specs
  - `Wholesale & Retail` — We Serve All
- Each stat: large bold number in navy, small descriptor in muted gray

#### Section 3 — Product Categories Grid
- Section title: "Our Product Range"
- 5 product category cards in a responsive grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`)
- Each card (shadcn Card):
  - Lucide icon (large, 48px, in cyan)
  - Category name (bold, 18px, navy)
  - 2-line description
  - "View Products →" link (cyan text)
  - Hover: subtle lift with `shadow-lg` and `border-blueprint-cyan` transition

**Card Data:**
```
1. Package icon      → Plastic Bags      → "Virgin & recycled bags, mattress bags, carry bags, refuse bags, and custom printed bags."
2. Layers icon       → Plastic Sheeting  → "LDPE/HDPE/BOPP sheeting, shrink wrap, bubblewrap, pallet wrap, UV-stabilised options."
3. Cylinder icon     → Plastic Tubing    → "Virgin & recycled tubing, furniture wrap, and ice lolly tubing in custom dimensions."
4. FlaskConical icon → Specialty Products→ "Printed polony casings, micro perforated bags — precision-crafted specialty solutions."
5. Sprout icon       → Agricultural      → "Mulch film, silage wrap, greenhouse sheeting, and silo grain bags for farming operations."
```

#### Section 4 — Why Choose Us (Features)
- Two-column layout (text left, icon list right) on desktop
- Section title: "Why Industry Leaders Choose Blueprint"
- 6 feature bullets with Lucide icons:
  - `CheckCircle` — Custom manufactured to exact specifications
  - `Truck` — Supply to individuals, businesses, wholesalers, retailers & government
  - `Factory` — In-house manufacturing ensuring quality control
  - `Ruler` — Wide dimension ranges across all product lines
  - `ShieldCheck` — Agricultural products with UV protection up to 10 years
  - `Phone` — Dedicated sales support team

#### Section 5 — Call to Action Banner
- Full-width, cyan background
- Centered: headline `"Ready to place an order?"`, subtext, and large "Contact Us Today" button (navy)

---

### PAGE 2: PRODUCTS OVERVIEW (`/products`)

- Page hero: short banner (300px height), navy bg, title "Our Products", breadcrumb
- Grid of 5 product category cards (same as home but larger — full description)
- Each card links to its detail page

---

### PAGE 3: BAGS (`/products/bags`)

**Hero banner**: navy, icon, title "Plastic Bags"

**Specs section** — display as a clean specs table (shadcn Card wrapping an HTML table):
| Spec | Value |
|---|---|
| Width | 50 mm – 2,450 mm |
| Length | 80 mm – 30,000 mm |
| Micron | 8 µm – 500 µm |

**Product variants** — grid of cards, one per variant:
1. **Virgin Bags** — Clear, black, smokey and colour options. Food-safe and industrial grade.
2. **Recycled Bags** — Eco-conscious option. Black, smokey, and colour variants available.
3. **Mattress Bags** — Heavy-duty protection for mattresses during storage and transport.
4. **Shrouds** — Custom-sized pallet and product shrouds for full coverage protection.
5. **Carry Bags** — Retail and industrial carry bags in various sizes and thicknesses.
6. **Refuse Bags** — Heavy-duty refuse and waste management bags.
7. **Printed Bags** — Custom printed bags with your branding — up to full colour.

**Bottom CTA**: "Need a custom bag spec? Contact our team." → link to `/contact`

---

### PAGE 4: SHEETING (`/products/sheeting`)

**Specs**:
| Spec | Value |
|---|---|
| Width | 50 mm – 2,950 mm |
| Micron | 20 µm – 500 µm |

**Product variants**:
1. **Clear LDPE/HDPE/BOPP Sheeting** — Virgin and recycled options for packaging and protection.
2. **Construction / Painting Sheeting** — Black and green sheeting with Agrement Certification.
3. **Drop Sheets** — Lightweight sheeting for painting and surface protection.
4. **Form Fill & Seal (FFS)** — Vertical and horizontal FFS film for automated packaging lines.
5. **Shrink Wrap** — Heat-activated shrink film for tight product bundling.
6. **Pallet Wrap / Stretch Wrap / Cling Wrap** — Load containment and pallet stabilisation.
7. **Bubblewrap** — Protective cushioning for fragile items in transit.
8. **UV Stabilised Sheeting** — Up to 10 years UV protection for outdoor applications.
9. **Barrier Tapes** — Red/White and Black/Yellow barrier tapes. Available in 100 M or 500 M rolls.

---

### PAGE 5: TUBING (`/products/tubing`)

**Specs**:
| Spec | Value |
|---|---|
| Width | 50 mm – 2,450 mm |
| Micron | 20 µm – 500 µm |

**Product variants**:
1. **Virgin Tubing** — High-clarity, food-grade and industrial tubing in custom dimensions.
2. **Recycled Tubing** — Cost-effective recycled plastic tubing for general applications.
3. **Furniture Wrap (Smokey)** — Protective smokey tubing for furniture transport and storage.
4. **Ice Lolly Tubing** — Food-safe clear tubing purpose-built for ice lolly production.

---

### PAGE 6: SPECIALTY PRODUCTS (`/products/specialty`)

**Product variants**:
1. **Printed Polony Casing** — Up to 10-colour quality printing. Available as flat rolls or shirred. Width: 25 mm – 230 mm. Thickness: 30 – 70 micron.
2. **Micro Perforated Bags** — Precision micro-perforated bags for produce and food packaging, allowing optimal airflow.

---

### PAGE 7: AGRICULTURAL PRODUCTS (`/products/agricultural`)

**Product variants**:
1. **Mulch Film** — Agricultural mulch film for weed suppression and soil temperature regulation.
2. **Silage Film / Fodder Wrap** — Specifications: 750 mm × 1,500 m × 23 or 25 micron. Available in green or white.
3. **Greenhouse Sheeting** — Up to 10 years UV protection. Designed for cucumber shrink and general greenhouse applications.
4. **Silo Grain Bags** — 100% co-extruded virgin material. Black inside, white outside for temperature management. Standard: 12 ft diameter × 150 m × 240 micron. Custom sizes available.

---

### PAGE 8: ABOUT (`/about`)

- Two-column section: story text (left) + key facts panel (right)
- Company story text: `"Blueprint Plastics & Packaging is a South African plastic manufacturing and wholesale company committed to quality, precision, and service. We supply to individuals, businesses, wholesalers, retailers, government departments, and manufacturers across Southern Africa. Every product is manufactured to your exact specifications and requirements."`
- Key facts panel (shadcn Card): Founded, Sectors Served, Product Lines, Custom Manufacturing: Yes
- Timeline section: company milestones (placeholder data, styled with a vertical line + dot component)
- Team values section: 3 values cards (Quality, Precision, Service)

---

### PAGE 9: FAQ (`/faq`)

Use shadcn `Accordion` for all questions.

Questions to include:
1. What is the minimum order quantity?
2. Can you manufacture custom sizes?
3. Do you supply to individuals or only businesses?
4. What plastic materials do you work with?
5. Do you offer printed bags or custom branding?
6. What is the lead time for custom orders?
7. Do you deliver nationally?
8. What is the difference between LDPE, HDPE, and BOPP sheeting?
9. Do your agricultural products come with UV protection?
10. How do I request a quote?

Use professional, helpful placeholder answers for each.

---

### PAGE 10: CONTACT (`/contact`)

- Two-column layout: form (left), contact details (right)
- Form fields (React Hook Form + Zod):
  - Name (required)
  - Company Name (optional)
  - Email (required, valid email)
  - Phone Number (optional)
  - Product Category (shadcn Select): Bags, Sheeting, Tubing, Specialty Products, Agricultural, Other
  - Message / Requirements (textarea, required, min 20 chars)
  - Submit button: "Send Enquiry"
- On submit: show a shadcn toast/success message (no actual backend required — simulate with a timeout)
- Right panel: Contact details card
  - Email: info@blueprintplastics.co.za (placeholder)
  - Phone: +27 (0)11 000 0000 (placeholder)
  - Address: Johannesburg, Gauteng, South Africa (placeholder)
  - Hours: Monday–Friday, 08:00–17:00

---

## COMPONENT ARCHITECTURE

Structure your `src/` folder like this:

```
src/
  components/
    layout/
      Navbar.jsx
      Footer.jsx
      Layout.jsx
    ui/                        ← shadcn auto-generates here
    shared/
      PageHero.jsx             ← reusable page banner (title, breadcrumb, bg)
      ProductCard.jsx          ← product category card
      ProductVariantCard.jsx   ← individual product variant card
      SpecsTable.jsx           ← clean specs table wrapper
      SectionHeader.jsx        ← section title + subtitle component
      CTABanner.jsx            ← reusable full-width CTA strip
  pages/
    Home.jsx
    Products.jsx
    Bags.jsx
    Sheeting.jsx
    Tubing.jsx
    Specialty.jsx
    Agricultural.jsx
    About.jsx
    FAQ.jsx
    Contact.jsx
  data/
    products.js                ← all product data as structured JS objects
  App.jsx
  main.jsx
  index.css
```

---

## CODE QUALITY STANDARDS

These are non-negotiable — enforce them as if this is a Stripe codebase:

1. **No hardcoded strings in JSX** — all product data lives in `src/data/products.js` and is imported.
2. **PropTypes or JSDoc** on every component prop.
3. **Semantic HTML** — use `<section>`, `<article>`, `<nav>`, `<main>`, `<footer>`, `<header>` correctly.
4. **Accessible** — all images have `alt` text, all interactive elements are keyboard-focusable, colour contrast meets WCAG AA.
5. **Responsive** — every layout is tested at 375px (mobile), 768px (tablet), 1280px (desktop).
6. **Consistent spacing** — use Tailwind spacing scale only (no arbitrary `px` values in classes unless necessary).
7. **No inline styles** — use Tailwind classes exclusively. Exception: Framer Motion `style` props.
8. **Smooth page transitions** — wrap `<Routes>` in Framer Motion `<AnimatePresence>` with a simple fade.
9. **404 page** — build a simple, branded not-found page and add it as the catch-all route.
10. **`<ScrollToTop />`** utility component — scrolls to top on route change.

---

## ANIMATIONS (FRAMER MOTION)

Apply sparingly and professionally:
- Hero elements: `fadeInUp` on mount (y: 40 → 0, opacity: 0 → 1, duration: 0.6)
- Stat cards: staggered fade-in (staggerChildren: 0.1)
- Product cards: fade-in when scrolled into view (`whileInView`, viewport: { once: true })
- Hover on cards: `whileHover: { y: -4 }` with `transition: { duration: 0.2 }`
- Page transitions: fade (opacity: 0 → 1, duration: 0.3)

**Do not** use bounce, spring physics, or anything that feels playful — this is a B2B industrial company.

---

## FINAL DELIVERY CHECKLIST

Before considering the build complete, verify:

- [ ] All 10 routes render without errors
- [ ] Navbar dropdown works on desktop and mobile drawer works on mobile
- [ ] All 5 product category pages render correct product data from `products.js`
- [ ] Contact form validates and shows success state
- [ ] FAQ accordion opens/closes all items
- [ ] Footer links navigate correctly
- [ ] Site is fully responsive at 375px, 768px, 1280px
- [ ] No console errors or warnings
- [ ] `npm run build` completes without errors

---

## NOTES

- Do not use placeholder image services (no lorempixel, picsum, etc.) — use styled div placeholders with icon + label instead if images are needed.
- Do not use any external API calls — this is a static marketing site.
- The design should feel like Stripe's marketing site meets an industrial manufacturer — clean, confident, data-forward, trustworthy.
- When in doubt about a design decision, ask yourself: "Would this look at home on stripe.com?" If yes, proceed. If no, simplify.

---

*Build it like you own it.*
