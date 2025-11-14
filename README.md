# StreamFlix - Movie Streaming Dashboard

A modern, Netflix-like streaming dashboard built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. This application fetches movie data from The Movie Database (TMDB) API and displays it in a beautiful, responsive interface.

## Features

- **Server-Side Rendering**: All movie data is fetched server-side for optimal performance
- **Dynamic Movie Details**: Click any movie poster to view detailed information
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices
- **Accessible**: Built with semantic HTML and ARIA labels for screen readers
- **Performance Optimized**: Uses Next.js Image component with priority loading for hero images

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **TMDB API**
- **Lucide React** (icons)

## Prerequisites

- Node.js 18+ installed
- A TMDB API key (free - get one at https://www.themoviedb.org/settings/api)

## Getting Started

### 1. Clone or download this project

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root directory and add your TMDB API key:

```env
TMDB_API_KEY=your_api_key_here
```

**Important**: Never commit your `.env.local` file to version control. The `.gitignore` file is already configured to exclude it.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Project Structure

```
my-streaming-dashboard/
├── app/
│   ├── layout.tsx          # Root layout with Header
│   ├── globals.css         # Global styles
│   ├── page.tsx            # Homepage (Server Component)
│   └── movie/
│       └── [id]/
│           └── page.tsx    # Dynamic movie detail page
├── components/
│   ├── Header.tsx          # Navigation header (Client)
│   ├── HeroBanner.tsx      # Hero banner with featured movie
│   ├── MovieRow.tsx        # Horizontal scrolling movie list (Client)
│   └── MovieCard.tsx       # Individual movie card (Client)
├── lib/
│   └── tmdb.ts             # TMDB API helper functions
├── types/
│   └── movie.ts            # TypeScript interfaces
├── public/
│   └── placeholder.jpg     # Placeholder for missing images
├── .env.local              # Environment variables (not committed)
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── README.md
```

## API Usage

This project uses the TMDB API to fetch movie data. The following endpoints are used:

- `/movie/popular` - Popular movies
- `/movie/now_playing` - Movies currently in theaters
- `/movie/top_rated` - Top rated movies of all time
- `/movie/{id}` - Detailed information for a specific movie

All API calls are made server-side using Next.js server components, ensuring fast page loads and optimal SEO.

## Building for Production

```bash
npm run build
npm run start
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Check TypeScript types

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `TMDB_API_KEY` | Your TMDB API key | Yes |

## Accessibility Features

- Semantic HTML elements (`header`, `nav`, `main`, `section`)
- ARIA labels on interactive elements
- Alt text on all images
- Keyboard navigation support
- Focus indicators for interactive elements

## Performance Optimizations

- Server-side data fetching (no client-side API calls)
- Next.js Image component with automatic optimization
- Priority loading for hero banner images
- Revalidation caching (1 hour) for API responses
- Responsive images with appropriate sizes

## License

This project is for educational purposes. Movie data and images are provided by TMDB.

## Acknowledgments

- Movie data provided by [The Movie Database (TMDB)](https://www.themoviedb.org/)
- Icons by [Lucide](https://lucide.dev/)
