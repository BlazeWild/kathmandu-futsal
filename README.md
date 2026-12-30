# Kathmandu Covered 5-a-Side Futsal Facility

Preliminary architectural, structural, electrical, drainage, and cost-estimation blueprint package — plus a **standalone offline interactive 3D investor presentation** — for a covered 5-a-side futsal facility in **Kathmandu, Nepal**.

> **Engineering Notice:** This repository contains **preliminary concept drawings and provisional NPR estimates only — NOT FOR CONSTRUCTION**. All structural member sizes, foundation dimensions, reinforcement schedules, anchor bolts, welds, electrical ratings, and drainage pipe sizes are marked **TO BE CONFIRMED (TBC)** and must be calculated and approved by qualified Nepal-registered professionals (**NBC 105, NBC 104, IS 800, IS 456**) after site survey and soil investigation.

---

## Key Project Dimensions (Preserved from Concept Sketch)

| Parameter | Value |
| :--- | :--- |
| **Main Facility Footprint** | `104 ft × 63 ft` (`31.70 m × 19.20 m`) |
| **Approx. Covered Floor Area** | `6,552 sq. ft.` (`608.7 m²`) |
| **Playing Court (incl. safety runoff)** | `92 ft × 52 ft` (`4,784 sq. ft.`, `6′-0″` end / `5′-6″` side clearance) |
| **Column Height (sketch)** | `≈ 13 ft` (`3.96 m`) — upgrade to **`18–20 ft`** recommended (TBC) |
| **Turf Options** | `40 mm` or `50 mm` artificial turf (TBC) |
| **Exterior Parking** | Designated paved area outside main structure (`5 cars + ~12–16 bikes`) |

---

## Standalone Investor Presentation (Live Interactive 3D)

Open **[`investor-presentation.html`](./investor-presentation.html)** directly in any modern browser — **no Node.js, server, or internet required**.

- **10 executive slides** tailored for Kathmandu investors
- **Live Three.js 3D Exterior & Interior models** (drag to orbit, zoom, pan)
- Toggles for **`13 ft` vs `18 ft` height**, **Daylight vs Evening/LED**, **Roof**, and **Netting**
- Interactive **NPR CAPEX breakdown** (`40 mm` / `50 mm`, `5% / 10% / 15%` contingency)
- Interactive **Revenue & Simple Payback Explorer** (illustrative scenario only)
- Keyboard navigation: `←` / `→` arrows, `F` for fullscreen

---

## Full 12-Sheet Blueprint Package (Web App)

```bash
npm install
npm run dev
```

Includes Sheets **G00, 3D-01, 3D-02, A01, A02, A03, A04, S01, S02, S03, A05, A06, E01, D01, and M01 (NPR BOQ)** with A3-landscape **Print / PDF** export.

### Build Commands

```bash
npm run build        # Build full blueprint app + investor deck into dist/
npm run build:deck   # Rebuild single-file offline presentation -> investor-presentation.html
```

---

## Cloudflare Pages Deployment

This repo is pre-configured for **Cloudflare Pages** (`wrangler.toml`, `public/_headers`, `public/_redirects`):

1. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select **`BlazeWild/kathmandu-futsal`**.
3. Use these build settings:
   - **Framework preset:** `Vite` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy! Live routes:
   - `/` → Full 12-sheet Blueprint App (mobile drawer + A3 PDF print)
   - `/presentation` (or `/deck`, `/investor-presentation.html`) → Standalone Interactive 3D Investor Deck
