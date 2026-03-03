# ISoul – Discover the Soul of the Soil

A premium, earthy-themed sustainable rural exploration and cultural discovery platform for Karnataka, India.

## Project Overview

ISoul is a government-supported, technology-enabled sustainable rural exploration platform that connects travelers with Karnataka's rich cultural heritage, local producers, and verified routes.

## Architecture

**Stack:** Full-stack TypeScript with React + Express + PostgreSQL

### Frontend (`client/src/`)
- **Framework:** React with Wouter for routing
- **Styling:** Tailwind CSS with custom earthy ISoul theme
- **Fonts:** Playfair Display (serif headings), Inter (body)
- **State:** TanStack Query for server state, React Context for cart
- **UI:** Shadcn/UI component library

### Backend (`server/`)
- **Runtime:** Node.js + Express
- **Database:** PostgreSQL via Drizzle ORM
- **Auth:** Replit Auth (OpenID Connect)

### Shared (`shared/`)
- Database schema definitions with Drizzle
- TypeScript types shared across frontend/backend

## Pages

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `pages/home.tsx` | Hero, about, impact stats, featured regions |
| `/explore` | `pages/explore.tsx` | All regions with search |
| `/explore/:slug` | `pages/region-detail.tsx` | Region detail with map, emergency contacts |
| `/farmers` | `pages/farmers.tsx` | Farmer stories grid |
| `/shop` | `pages/shop.tsx` | E-commerce with cart |
| `/checkout` | `pages/checkout.tsx` | Checkout and order placement |
| `/safe-travel` | `pages/safe-travel.tsx` | Verified routes, emergency info |
| `/partner` | `pages/partner.tsx` | Farmer/provider registration forms |
| `/impact` | `pages/impact.tsx` | Impact metrics and charts |
| `/privacy` | `pages/legal.tsx` | Privacy Policy |
| `/terms` | `pages/legal.tsx` | Terms of Use |
| `/responsible-travel` | `pages/legal.tsx` | Responsible Travel Policy |
| `/sustainability` | `pages/legal.tsx` | Sustainability Commitment |

## Color Palette

| Name | Hex | HSL | Usage |
|------|-----|-----|-------|
| Deep Forest Green | #1F3D2B | 141 33% 18% | Primary |
| Coffee Brown | #5C3A21 | 26 47% 25% | Secondary |
| Earth Beige | #E8D8C3 | 34 43% 84% | Background accents |
| Mist Grey | #A8B2A1 | 110 7% 66% | Muted text |
| Warm Copper | #A66E2E | 33 57% 42% | Accent/CTA |

## Database Schema

- `users` + `sessions` — Replit Auth
- `regions` — Karnataka destinations with cultural info
- `farmers` — Local producers and their stories
- `products` — Farm-origin products (coffee, spices, tea, handmade)
- `routes` — GPS-verified travel routes
- `partner_applications` — Farmer/provider registrations
- `orders` — E-commerce orders

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/regions` | All regions |
| GET | `/api/regions/:slug` | Region by slug |
| GET | `/api/farmers` | All farmers |
| GET | `/api/products` | All products (with ?category filter) |
| GET | `/api/routes` | All verified routes |
| POST | `/api/partners` | Partner application |
| POST | `/api/orders` | Create order |
| GET | `/api/auth/user` | Current user |

## Key Features

- Earthy, elegant design with Playfair Display serif headings
- Hero sections with dark gradient washes for readable text
- Shopping cart with localStorage persistence
- Recharts for impact data visualization
- Partner registration forms with Zod validation
- Emergency contact information per region
- Responsible travel guidelines throughout
- Privacy Policy, Terms, and Sustainability pages
- Mobile-responsive navigation with slide-out menu
- Replit Auth integration (sign in with Google, GitHub, etc.)

## Running Locally

The `Start application` workflow runs `npm run dev` which starts both the Express backend and Vite frontend on port 5000.

Database migrations: `npm run db:push`
