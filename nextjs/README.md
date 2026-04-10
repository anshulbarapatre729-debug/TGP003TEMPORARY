# 🛒 Smart Cart — AI-Powered Price Comparison & Monitoring

Smart Cart is a high-performance, data-driven shopping companion designed to help users find the best deals across major Indian retailers (Amazon, Flipkart) using real-time scraping and OpenAI-powered deal analysis.

![Dashboard Preview](file:///c:/Users/LENOVO/OneDrive/ドキュメント/Desktop/Smart_Cart_v01/nextjs/public/assets/images/dashboard_preview.png)

## 🚀 Key Features

- **Live Multi-Retailer Search**: Instant price comparison between Amazon and Flipkart using custom scraping logic.
- **AI Deal Analysis**: Leverage OpenAI to get an "AI Verdict" on whether a deal is worth your money.
- **Automated Price Watchlist**: Track your favorite products to see historical price logs and receive alerts.
- **Notification Center**: Real-time alerts for price drops directly in the dashboard.
- **Dual Theme Engine**: Seamlessly switch between a premium Dark Mode and a crisp Light Mode.
- **Modern Performance**: Built on Next.js 16 with Turbopack for lightning-fast responsiveness.

## 🛠️ Technology Stack

- **Framework**: [Next.js 16.2.3](https://nextjs.org/) (App Router + Turbopack)
- **Database & Auth**: [Supabase](https://supabase.com/) (PostgreSQL + JWT Auth)
- **AI Engine**: [OpenAI GPT-4o](https://openai.com/)
- **Data Sourcing**: Custom Scrapers via RapidAPI (Ecommerce Scraper, Amazon Data, Flipkart Data)
- **Styling**: Vanilla CSS with Semantic Variables (Variable-first design)
- **State Management**: React Context (Auth, Theme)

## 🔧 Installation & Setup

### 1. Prerequisites
- Node.js 18+ 
- Supabase Project
- OpenAI API Key
- RapidAPI Credentials (Ecommerce Scraper)

### 2. Environment Variables
Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
OPENAI_API_KEY=your_openai_key
RAPIDAPI_KEY=your_rapidapi_key
```

### 3. Run Development Server
```bash
npm install
npm run dev
```

## 🏗️ Technical Architecture

- **Proxy Layer**: Replaced deprecated `middleware.ts` with the new `proxy.ts` convention to handle request-level routing and session persistence.
- **Server Actions**: All data fetching (Scraping, Tracking, Refreshing) is handled via secured Server Actions for maximum speed and SEO compatibility.
- **Theme Variables**: Global CSS tokens (`--bg-page`, `--text-main`, etc.) ensure 100% theme consistency across complex UI components.

## ✅ Production Readiness
The codebase has been validated with a full production build (`npm run build`). All TypeScript errors have been resolved, and static page generation is optimized for deployment on Vercel or Cloud Run.

---
Built with ❤️ by Nishant & Antigravity
