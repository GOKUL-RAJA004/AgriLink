# AgriLink – New Tech for All Farmers

A mobile-first, multilingual agricultural marketplace PWA built with React, TypeScript, and Vite.

## Features

- **Machine Rental** — Browse 50+ machines with time-slot booking
- **Labor Hiring** — Find and hire workers with skill-based filtering
- **Crop Selling** — List and buy crops with market price comparison
- **AI Voice Assistant** — Multilingual voice commands in 6 languages
- **My Bookings** — Track booking status (Pending → Confirmed → In Progress → Completed)
- **Smart Suggestions** — Location-based recommendations
- **PWA** — Installable, offline-ready mobile web app

## Supported Languages

| Language | Code | Script |
|----------|------|--------|
| Tamil | ta-IN | தமிழ் |
| English | en-IN | English |
| Hindi | hi-IN | हिन्दी |
| Malayalam | ml-IN | മലയാളം |
| Telugu | te-IN | తెలుగు |
| Kannada | kn-IN | ಕನ್ನಡ |

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build**: Vite 8
- **Styling**: Vanilla CSS (mobile-first)
- **Icons**: Lucide React
- **Fonts**: Inter, Noto Sans (Tamil, Devanagari, Malayalam, Telugu, Kannada)
- **PWA**: Service Worker + Web App Manifest

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Deployment

### Vercel
```bash
npm i -g vercel
vercel
```

### Netlify
- Build command: `npm run build`
- Publish directory: `dist`

## Project Structure

```
src/
├── components/     # Layout, VoiceAssistant
├── context/        # AppContext (state, auth, i18n)
├── data/           # Mock data, images registry
├── locales/        # ml.ts, te.ts, kn.ts translations
├── pages/          # Home, MachineRental, LaborHiring, CropSelling, Profile...
└── types.ts        # TypeScript interfaces
public/
├── manifest.json   # PWA manifest
├── sw.js           # Service worker
└── icons/          # PWA icons
```

## License

MIT
