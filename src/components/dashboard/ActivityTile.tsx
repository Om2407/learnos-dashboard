"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { generateActivityData, getActivityColor } from "@/lib/activity";

export function ActivityTile() {
  const [weeks, setWeeks] = useState<{ date: string; count: number }[][]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const activityData = generateActivityData(12);
    const w: typeof activityData[] = [];
    for (let i = 0; i < activityData.length; i += 7) {
      w.push(activityData.slice(i, i + 7));
    }
    setWeeks(w);
    setTotal(activityData.reduce((sum, d) => sum + d.count, 0));
  }, []);

  return (
    <motion.article
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative rounded-2xl overflow-hidden bg-bg-card border border-border-subtle p-5 h-52 noise-overlay group cursor-pointer"
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border border-accent-cyan/20" />

      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-accent-cyan" />
            <span className="text-sm font-display font-semibold text-white">Activity</span>
          </div>
          <span className="text-xs text-slate-500 font-body">{total} sessions</span>
        </div>

        <div className="flex gap-1 flex-1 items-end">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1 flex-1">
              {week.map((day, di) => (
                <motion.div
                  key={di}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (wi * 7 + di) * 0.005, type: "spring", stiffness: 300, damping: 20 }}
                  className={`aspect-square rounded-sm ${getActivityColor(day.count)}`}
                  title={`${day.date}: ${day.count} sessions`}
                />
              ))}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-1.5 mt-3">
          <span className="text-[10px] text-slate-600 font-body">Less</span>
          {[0, 1, 2, 3, 4].map((v) => (
            <div key={v} className={`w-2.5 h-2.5 rounded-sm ${getActivityColor(v)}`} />
          ))}
          <span className="text-[10px] text-slate-600 font-body">More</span>
        </div>
      </div>
    </motion.article>
  );
}