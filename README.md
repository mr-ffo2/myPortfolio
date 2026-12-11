# Folarin Favour Olaoluwapo — Cloud Engineer Portfolio, ATS Resume & Event ID Card

A fast, zero-build static portfolio tailored for recruiters, engineering leaders, and business decision-makers — plus an **ATS-optimized resume** and a **printable Event Networking ID Card with a huge scannable QR code**.

## What Is Included

1. **Portfolio (`index.html`)**
   - Highlights production impact at **eFarming** (**60% AWS cloud bill reduction**, MediaConvert vs. Lambda + FFmpeg trade-off engineering, S3/Glacier 7-day lifecycle governance, least-privilege IAM, and $50 CloudWatch billing guardrails).
   - **How I Make Architecture Decisions**: 4 pillars tailored to what businesses & recruiters look for (Trade-offs, FinOps, Security, IaC/CI-CD).
   - **Filterable AWS & DevOps Case Studies**: All 7 Medium-documented projects linked directly with Business Need, Architecture Decision, and Outcome.
   - **Skills, Certifications & Education**: Structured cleanly with JSON-LD `Person` metadata and Light/Dark mode.

2. **ATS-Optimized Resume (`resume.html`)**
   - Single-column, semantic HTML layout (no multi-column tables or rating-dot graphics that break ATS parsers).
   - Includes **Print / Save ATS PDF** and **Download Plain-Text (.txt)** export buttons.

3. **Event Networking ID Card & Huge QR Code (`card.html`)**
   - Two ready-to-print formats:
     - **Event ID Badge (`3.5" × 5"`)** with a huge vector SVG QR code.
     - **Pocket / Wallet Card (`3.5" × 2"` Front & Back)**.
   - Live URL input (saved in browser `localStorage`), 1-copy or 4-copy A4 print sheet layout, Light/Navy styles, and **Download Huge QR (.svg)**.

## Quick Local Preview

```bash
npm run dev
```

Then open:
- Portfolio: `http://localhost:4173/index.html`
- ATS Resume: `http://localhost:4173/resume.html`
- Event ID Card: `http://localhost:4173/card.html`

## Optional Personalization

- **Headshot Photo**: Save your photo at `assets/avatar.jpg` — it automatically replaces the `FFO` monogram on both the portfolio and the Event ID Card.
- **LinkedIn / Socials**: Update `assets/js/profile-data.js` (`person.profiles.linkedin.url`, etc.) and every page updates automatically.

## Deploy Static Files

Since `index.html`, `resume.html`, `card.html`, and `assets/` are pure static files (with no build step required), you can upload them directly to:
- **AWS S3 + CloudFront (with Origin Access Control)**
- **GitHub Pages**
- **Cloudflare Pages / Vercel / Netlify**

Once live, open `/card.html` on your deployed URL (or paste your live URL into the QR URL box) and print your Event ID Cards!
