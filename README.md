## Argon Branding Web Experience

Full-stack React + Tailwind + Node website that communicates the brand identity, growth operations engine, content program, and pilot success kit for a branding and marketing initiative.

### Stack
- **Frontend:** Vite + React + TypeScript + Tailwind CSS
- **Backend:** Node.js + Express + CORS

### Getting Started
```bash
# Install dependencies
cd backend && npm install
cd ../frontend && npm install

# Start backend API (http://localhost:5000)
cd backend
npm run dev

# In a new terminal, start the frontend (http://localhost:5173)
cd frontend
npm run dev
```

Set `VITE_API_URL` in `frontend/.env` if the backend runs on a different origin; defaults to `http://localhost:5000`.

### Key Features
- Brand & design system: logotype usage, palette, typography scale, voice/tone, UI kit, landing page experiments, CTA banners.
- Growth operations & analytics engine: CRM configuration, risk scan flow, email infrastructure, analytics tracking plan, weekly scorecard, recommendations.
- Content & evidence hub: editorial calendar, video assets, case study and huddle pack downloads, executive summary template.
- Pilot success kit: onboarding checklist with concierge upload wizard emphasis, manager huddle pack, executive summary scorecard tiles.

All sections are responsive, accessible, and optimized with semantic markup, metadata, and reusable data-driven components. Backend endpoints feed live data for scorecards, editorial calendars, recommendations, and downloadable assets.*** End Patch

