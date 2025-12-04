# TinyLink - URL Shortener

A modern URL shortener built with Next.js, TypeScript, and Tailwind CSS.

## Features

- ✨ Create short links with custom or auto-generated codes
- 📊 Track click statistics for each link
- 🔍 Search and filter links
- 📱 Fully responsive design
- 🚀 Fast redirects with click tracking
- 🗑️ Delete links when no longer needed

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL (Neon)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Neon PostgreSQL database (free tier available at [neon.tech](https://neon.tech))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd tinylink
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your database URL:
```
DATABASE_URL=postgresql://user:password@host/database
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

### Health Check
- `GET /healthz` - Returns system health status

### Links Management
- `GET /api/links` - List all links
- `POST /api/links` - Create a new link
- `GET /api/links/:code` - Get stats for a specific link
- `DELETE /api/links/:code` - Delete a link

### Redirect
- `GET /:code` - Redirect to target URL (302)

## Pages

- `/` - Dashboard (list, add, delete links)
- `/code/:code` - Stats page for a specific link
- `/:code` - Redirect endpoint

## Deployment

### Deploy to Vercel

1. Push your code to GitHub

2. Import your repository on [Vercel](https://vercel.com)

3. Add environment variables:
   - `DATABASE_URL` - Your Neon PostgreSQL connection string
   - `NEXT_PUBLIC_BASE_URL` - Your production URL (e.g., https://your-app.vercel.app)

4. Deploy!

### Database Setup (Neon)

1. Sign up at [neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string
4. Add it to your environment variables

The database table will be created automatically on first API call.

## Features Checklist

- ✅ Create short links with custom codes
- ✅ Auto-generate codes if not provided
- ✅ Validate URLs before saving
- ✅ Check for duplicate codes (409 error)
- ✅ 302 redirects with click tracking
- ✅ Delete links (404 after deletion)
- ✅ Dashboard with search/filter
- ✅ Stats page for individual links
- ✅ Responsive design
- ✅ Form validation and error handling
- ✅ Loading states
- ✅ Copy to clipboard functionality

## License

MIT
