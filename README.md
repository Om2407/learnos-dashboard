# LearnOS — Student Dashboard

A futuristic, animated student learning dashboard built as part of the Frontend Intern Challenge. Dark mode, Bento grid layout, live Supabase data, and smooth Framer Motion animations throughout.

**Live Demo:** [your-app.vercel.app](https://learnos-dashboard-om.vercel.app/)




<img width="1919" height="868" alt="image" src="https://github.com/user-attachments/assets/962cdb08-59c2-4587-bc15-736c67ad0e0c" />

---

## What I Built

The dashboard has a collapsible sidebar on the left and a Bento-style grid on the right. The grid includes a hero welcome tile, a stats bar with quick numbers, dynamic course cards pulled from Supabase, and an activity contribution graph. Everything animates in with a staggered reveal on page load, and hover states use spring physics to feel natural rather than mechanical.

---

## Tech Stack

- **Next.js 14** (App Router)
- **Supabase** — PostgreSQL database, queried server-side
- **Tailwind CSS** — utility-first styling with a custom dark theme
- **Framer Motion** — all animations and transitions
- **Lucide React** — icons, dynamically rendered from the `icon_name` field in the DB
- **TypeScript** — typed throughout, especially the Supabase response payloads

---

## Architecture Decisions

### Server vs Client Split

I kept data fetching entirely on the server. The main `page.tsx` is a Server Component — it calls `getCourses()` from `lib/supabase-server.ts` which uses `@supabase/supabase-js` directly (no cookies needed since this is read-only public data). The result is passed as props to the client-side `BentoGrid` component which handles all the animation logic.

The reason I did it this way: I wanted the course data to be fetched before anything renders on the client, so there's no waterfall or loading flash for the main content. The `<Suspense>` boundary in `page.tsx` shows skeleton loaders during this fetch.

### Suspense + Skeletons

Wrapped `DashboardContent` in a `<Suspense>` boundary with a `DashboardSkeleton` fallback. The skeleton uses a shimmer animation defined in `globals.css` — it's a CSS-only approach so it works even before the JS hydrates.

### Animations

All animations use `transform` and `opacity` only — no layout-triggering properties like `height`, `width`, or `margin`. This keeps everything on the GPU compositor thread and avoids layout shifts.

The sidebar uses Framer Motion's `layoutId` on the active nav background, so switching between nav items feels snappy and physical rather than a simple fade.

Course cards detect when they enter the viewport via `useInView` before triggering the progress bar animation — this way the bar only fills up when the user can actually see it.

### Dynamic Icons

The `icon_name` field in Supabase stores a Lucide icon name as a string (e.g., `"code-2"` or `"brain"`). The `CourseCard` converts this to PascalCase at runtime and does a dynamic lookup from the `lucide-react` namespace object. Falls back to `BookOpen` if the name doesn't match anything.

---

## Database Setup

Create a free project at [supabase.com](https://supabase.com) and run this in the SQL editor:

```sql
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  icon_name text not null default 'book-open',
  created_at timestamp with time zone default now()
);

-- Seed data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'code-2'),
  ('System Design for Frontend Devs', 42, 'layers'),
  ('TypeScript Deep Dive', 88, 'file-code'),
  ('Web Performance Fundamentals', 30, 'zap');
```

---

## Local Setup

```bash
git clone https://github.com/your-username/student-dashboard
cd student-dashboard
npm install

# Create your env file
cp .env.example .env.local
# Fill in your Supabase URL and anon key

npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Get these from your Supabase project dashboard under **Settings → API**.

---

## Deployment

Push to GitHub, import to [Vercel](https://vercel.com), and add the two environment variables in the Vercel project settings. That's it — Vercel handles the Next.js build automatically.

---

## Folder Structure

```
src/
├── app/
│   ├── layout.tsx         # Root layout with font imports
│   ├── page.tsx           # Server Component — fetches courses, renders dashboard
│   ├── loading.tsx        # Full-page skeleton shown during navigation
│   ├── error.tsx          # Error boundary with Supabase connection hint
│   └── globals.css        # Base styles, shimmer keyframes, scrollbar
├── components/
│   ├── sidebar/
│   │   └── Sidebar.tsx    # Collapsible sidebar + mobile bottom nav
│   ├── dashboard/
│   │   ├── BentoGrid.tsx  # Staggered grid wrapper
│   │   ├── HeroTile.tsx   # Welcome tile with XP bar
│   │   ├── CourseCard.tsx # Dynamic course tiles with progress bar
│   │   ├── ActivityTile.tsx # Contribution graph
│   │   └── StatsBar.tsx   # Quick stats row
│   └── ui/
│       └── DashboardSkeleton.tsx
├── lib/
│   ├── supabase.ts        # Client-side Supabase instance
│   ├── supabase-server.ts # Server-side data fetching
│   └── activity.ts        # Mock activity data generator
└── types/
    └── index.ts           # TypeScript interfaces
```



Made By Om Gupta❤️
