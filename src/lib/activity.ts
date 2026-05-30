import { ActivityDay } from "@/types";

// Generate mock activity data for the contribution graph
export function generateActivityData(weeks: number = 12): ActivityDay[] {
  const days: ActivityDay[] = [];
  const today = new Date();

  for (let i = weeks * 7 - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    // Weighted random — more activity on weekdays
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const rand = Math.random();

    let count = 0;
    if (rand > (isWeekend ? 0.7 : 0.4)) {
      count = Math.floor(Math.random() * (isWeekend ? 3 : 5)) + 1;
    }

    days.push({
      date: date.toISOString().split("T")[0],
      count,
    });
  }

  return days;
}

export function getActivityColor(count: number): string {
  if (count === 0) return "bg-bg-card border border-border-subtle";
  if (count === 1) return "bg-accent-blue/20";
  if (count === 2) return "bg-accent-blue/40";
  if (count === 3) return "bg-accent-blue/60";
  return "bg-accent-blue/90";
}
