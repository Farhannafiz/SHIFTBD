"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity } from "lucide-react";
import { liveActivities } from "@/lib/mock-data";

export function LiveActivityTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % liveActivities.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-primary text-primary-foreground text-xs py-1.5 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 flex items-center justify-center gap-2">
        <span className="flex items-center gap-1 font-medium shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
          </span>
          LIVE
        </span>
        <Activity className="h-3 w-3 shrink-0 opacity-80" />
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="truncate"
          >
            {liveActivities[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
