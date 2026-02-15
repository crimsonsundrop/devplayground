# RentScout - Map-Based Rentals Search

A modern real estate rentals search application built with Next.js, heavily modeled around Google Maps and Corner. Features an interactive map-based UI where you can explore rental listings visually.

## Features

- **Interactive Map** - Browse listings on a CARTO Voyager map with price pill markers
- **Bidirectional Interaction** - Hover over a listing card to highlight its marker on the map, and vice versa
- **Popup Previews** - Click any marker to see a quick preview card with image, price, and key details
- **Smart Filtering** - Filter by bedrooms, price range, property type, pet policy, laundry, and more
- **Sort Options** - Sort by price (low/high), newest listed, or square footage
- **Search as I Move** - Toggle whether results filter based on the visible map area
- **Property Details** - Full-screen modal with image gallery, amenities, contact info, and availability
- **Mobile Responsive** - Map/list toggle for mobile, drawer-style navigation
- **Beautiful UI** - Clean, modern design with smooth animations and micro-interactions

## Tech Stack

- **Next.js 16** with App Router
- **TypeScript** for type safety
- **Tailwind CSS v4** for styling
- **Leaflet + React-Leaflet** for the interactive map (no API key needed)
- **CARTO Voyager** map tiles (free, open-source)

## Getting Started

```bash
cd rentals-search
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
rentals-search/
├── src/
│   ├── app/
│   │   ├── globals.css       # Global styles + Tailwind theme
│   │   ├── layout.tsx         # Root layout with fonts and Leaflet CSS
│   │   └── page.tsx           # Main page orchestrating all components
│   ├── components/
│   │   ├── FilterBar.tsx      # Search filters (beds, price, type, etc.)
│   │   ├── Header.tsx         # Top navigation bar
│   │   ├── Icons.tsx          # SVG icon components
│   │   ├── ListingSidebar.tsx # Scrollable listing cards panel
│   │   ├── MapPopup.tsx       # Map marker popup preview component
│   │   ├── MapView.tsx        # Leaflet map with price markers
│   │   ├── PropertyCard.tsx   # Individual listing card
│   │   └── PropertyDetail.tsx # Full property detail modal
│   ├── data/
│   │   └── properties.ts     # 20 mock LA-area rental listings
│   ├── lib/
│   │   └── utils.ts          # Utility functions and constants
│   └── types/
│       └── property.ts       # TypeScript interfaces
├── package.json
├── tsconfig.json
└── postcss.config.mjs
```

## Mock Data

The app includes 20 realistic rental listings across the Greater Los Angeles area, including neighborhoods like Downtown LA, Silver Lake, Echo Park, Venice, Santa Monica, Highland Park, and more. Each listing has:

- Multiple images (from Unsplash)
- Realistic pricing ($1,350 - $5,500/mo)
- Detailed descriptions and amenities
- GPS coordinates for accurate map placement
- Contact information
