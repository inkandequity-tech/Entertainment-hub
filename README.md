# 🎬 Entertainment Hub

A Netflix-inspired entertainment dashboard PWA built with Next.js 14. Watch movies, listen to music, read books, play games, and more — all in one place.

## ✨ Features

- 🎬 **Movies** — Public domain classics from Internet Archive
- 📺 **TV Shows** — Documentaries and series
- 🎵 **Music** — Live radio streams and music channels
- 🎙️ **Podcasts** — Top YouTube-hosted podcasts
- 📚 **Books** — Classic literature from Project Gutenberg
- 🎓 **Learning** — MIT, Khan Academy, educational YouTube
- 🌍 **Documentaries** — Nature, tech, and social documentaries
- 🎮 **Games** — Browser-based games
- 🔞 **Adult Section** — Age-gated, local-only, toggle-enabled

## 🚀 Quick Start

```bash
git clone https://github.com/inkandequity-tech/Entertainment-hub
cd Entertainment-hub
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📦 Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2: GitHub Integration
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Click **Deploy** — zero configuration needed

## 🗂️ Project Structure

```
entertainment-hub/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with PWA meta
│   │   ├── page.tsx            # Main app shell
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx     # Desktop sidebar nav
│   │   │   └── BottomNav.tsx   # Mobile bottom nav
│   │   ├── media/
│   │   │   ├── MediaCard.tsx   # Individual media card
│   │   │   ├── Carousel.tsx    # Horizontal scroll carousel
│   │   │   ├── HeroBanner.tsx  # Featured hero banner
│   │   │   └── MediaPlayer.tsx # Embed player (modal/mini/fullscreen)
│   │   ├── sections/
│   │   │   ├── HomeSection.tsx # Home page layout
│   │   │   ├── SectionView.tsx # Category section view
│   │   │   └── AdultSection.tsx# Age-gated adult section
│   │   └── ui/
│   │       └── SearchModal.tsx # Search overlay
│   ├── data/
│   │   ├── movies.ts           # Movie & TV data
│   │   ├── content.ts          # Music, books, games, etc.
│   │   └── index.ts            # Data aggregation + search
│   ├── hooks/
│   │   ├── useUserPrefs.ts     # LocalStorage preferences
│   │   └── usePlayer.ts        # Player state management
│   ├── lib/
│   │   └── nav.ts              # Navigation config
│   └── types/
│       └── index.ts            # TypeScript types
├── public/
│   ├── manifest.json           # PWA manifest
│   ├── icons/                  # PWA icons (generate from icon.svg)
│   └── favicon.svg
├── next.config.js              # Next.js + PWA config
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript config
└── package.json
```

## 🛠️ Tech Stack

| Tech | Version | Purpose |
|------|---------|---------|
| Next.js | 14.2.5 | React framework |
| React | 18 | UI library |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3.4 | Styling |
| next-pwa | 5.6 | PWA support |
| lucide-react | 0.383 | Icons |

## 📱 PWA Setup

The app is installable as a PWA on:
- **Android Chrome**: "Add to Home Screen" prompt
- **iOS Safari**: Share → "Add to Home Screen"
- **Desktop Chrome/Edge**: Install button in address bar

### Generate PWA Icons
```bash
npx pwa-asset-generator public/icons/icon.svg public/icons --manifest public/manifest.json
```

## 🎨 Design System

Colors defined in `tailwind.config.ts`:
- `hub-bg`: `#0a0a0f` — Main background
- `hub-surface`: `#12121a` — Card surfaces
- `hub-card`: `#1a1a26` — Card backgrounds
- `hub-accent`: `#e50914` — Netflix red accent
- `hub-gold`: `#f5c518` — IMDb gold for ratings

Fonts:
- **Display**: Playfair Display (headings)
- **Body**: DM Sans (UI text)

## 📊 Media Strategy

All content uses **legal embedded players**:

| Category | Sources |
|----------|---------|
| Movies | Internet Archive (public domain) |
| TV/Docs | YouTube, Internet Archive |
| Music | YouTube Music Radio |
| Podcasts | YouTube |
| Books | Project Gutenberg, Open Library |
| Learning | YouTube (MIT, Khan Academy) |
| Games | Browser game embeds |

## ⚙️ Configuration

### Adding New Content

Edit `src/data/movies.ts` or `src/data/content.ts`:

```typescript
{
  id: 'unique-id',
  title: 'Title',
  description: 'Description',
  thumbnail: 'https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg',
  category: 'movies', // movies | tv | music | podcasts | books | learning | documentaries | games
  embedUrl: 'https://www.youtube.com/embed/VIDEO_ID',
  year: 2024,
  rating: 8.5,
  genre: ['Drama', 'Thriller'],
  source: 'YouTube',
  isFeatured: true,
  isNew: true,
}
```

### LocalStorage Keys
- `hub_prefs` — User preferences (favorites, history, adult toggle, volume)

## 🔒 Privacy

- **No backend** — Pure frontend PWA
- **No authentication** — No accounts needed
- **No tracking** — No analytics or cookies
- **LocalStorage only** — All data stays on your device
- **Adult section** — Age-gated, local-only history, no autoplay

## 📄 License

MIT License — Free for personal and commercial use.

---

Built with ❤️ using Next.js 14 + Tailwind CSS
