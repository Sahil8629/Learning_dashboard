# NeuroPulse — Next-Gen Learning Dashboard

A futuristic, highly animated student dashboard built with Next.js 14 App Router, Supabase, Tailwind CSS, and Framer Motion.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Fill in your Supabase URL and anon key

# 3. Seed your Supabase database
# Run the SQL in lib/mock-data.ts in your Supabase SQL editor

# 4. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **No Supabase yet?** The app auto-falls back to mock data so you can preview the UI immediately.

---

## 🗄️ Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **Settings → API** and copy your Project URL and anon key
3. Paste them into `.env.local`
4. Go to the **SQL Editor** and run:

```sql
CREATE TABLE IF NOT EXISTS courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  progress INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  icon_name TEXT NOT NULL DEFAULT 'BookOpen',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns', 75, 'Code2'),
  ('Machine Learning Fundamentals', 42, 'Brain'),
  ('System Design Mastery', 88, 'Layers'),
  ('Database Architecture', 30, 'Database');
```

---

## 🏗️ Architecture

### Server / Client Component Split

| Component | Type | Reason |
|---|---|---|
| `app/page.tsx` | **Server** | Fetches Supabase data securely, no API key exposed to client |
| `CoursesData` (inline) | **Server** | Async data fetch with error handling |
| `BentoGrid` | **Client** | Uses Framer Motion (requires browser APIs) |
| `Sidebar` | **Client** | Stateful collapse/active navigation |
| `CourseCard` | **Client** | `useInView` for animated progress bar |
| `ActivityTile` | **Client** | `useMemo` for activity generation |

### Key Decisions

**Why `createServerClient()` instead of `@supabase/ssr`?**  
The `@supabase/ssr` package is designed for cookie-based auth flows. Since this dashboard uses only the anon key for public reads, a plain `createClient` with `persistSession: false` is simpler and sufficient. If you add auth, swap to `@supabase/ssr`.

**Zero Layout Shifts**  
All hover and entrance animations use only `transform` (scale, translateY) and `opacity`. No `width`, `height`, `margin`, or `padding` are animated, ensuring zero CLS.

**Suspense Boundary**  
The entire `CoursesData` server component is wrapped in `<Suspense>` with a skeleton fallback. This means the page shell (including the sidebar) renders immediately, and the grid tiles stream in once Supabase responds.

**Spring Physics**  
All interactive motions use `type: "spring"` with `stiffness: 300, damping: 20` for a natural, bouncy feel instead of linear CSS transitions.

---

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout, fonts
│   ├── page.tsx            # Dashboard page (Server Component)
│   ├── loading.tsx         # Suspense fallback skeleton
│   ├── error.tsx           # Error boundary (Client)
│   └── globals.css         # Tailwind + custom CSS
├── components/
│   ├── sidebar/
│   │   └── Sidebar.tsx     # Collapsible nav (Client)
│   ├── tiles/
│   │   ├── BentoGrid.tsx   # Staggered grid (Client)
│   │   ├── HeroTile.tsx    # Welcome + streak
│   │   ├── CourseCard.tsx  # Dynamic course tile
│   │   ├── ActivityTile.tsx # Contribution graph
│   │   └── StatsTile.tsx   # Stat widgets
│   └── ui/
│       └── CoursesLoadingSkeleton.tsx
├── lib/
│   ├── supabase.ts         # Supabase client factory
│   ├── utils.ts            # cn(), activity generator
│   └── mock-data.ts        # Fallback + seed SQL
├── types/
│   └── index.ts            # TypeScript interfaces
├── .env.example
└── README.md
```

---

## 🎨 Design Choices

- **Font**: Syne (display) + DM Sans (body) + JetBrains Mono — techy without being cliché
- **Color**: Deep near-black base (#080c12) with cyan/purple accents — cyber-minimalist
- **Grid**: Bento layout with `auto-rows-auto` for natural height variation
- **Responsive**: Full sidebar (desktop) → icon-only (tablet) → bottom nav (mobile)

## 📦 Deploy on Vercel

```bash
vercel deploy
```

Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel Environment Variables.





