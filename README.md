# ShiftBD — Real-Time Workforce Marketplace Demo

Bangladesh's real-time temporary staffing marketplace — an investor-ready frontend prototype.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** components
- **Framer Motion** animations
- **Recharts** analytics
- **next-themes** dark/light mode

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page — investor storytelling |
| `/business` | Restaurant/business dashboard |
| `/worker` | Student/gig worker dashboard |
| `/admin` | Platform operations dashboard |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- Two-sided marketplace visualization
- Live activity ticker & toast notifications
- Emergency shift creation modal
- Worker applicant cards with trust scores
- Shift timeline (accept → travel → check-in → pay)
- Wallet with bKash/Nagad mock payouts
- Admin fraud monitoring & Bangladesh city heatmap
- Animated charts & skeleton loading states
- Dark/light mode toggle

## Note

This is a **frontend-only demo** with mock JSON data. No backend or authentication.
