-- Run this in your Supabase SQL Editor
-- Go to: supabase.com → Your Project → SQL Editor → New Query

-- 1. Create the courses table
create table if not exists courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null default 0
    check (progress >= 0 and progress <= 100),
  icon_name text not null default 'book-open',
  created_at timestamp with time zone default now()
);

-- 2. Enable Row Level Security (good practice)
alter table courses enable row level security;

-- 3. Allow public read access (anon key)
create policy "Allow public read" on courses
  for select using (true);

-- 4. Seed with sample data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'code-2'),
  ('System Design for Frontend Devs', 42, 'layers'),
  ('TypeScript Deep Dive', 88, 'file-code'),
  ('Web Performance Fundamentals', 30, 'zap');
