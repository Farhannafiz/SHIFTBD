"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Users, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const mockApplicants = [
  { name: "Rafi A.", dist: "0.8km", score: 98, status: "applied" },
  { name: "Nusrat J.", dist: "1.2km", score: 95, status: "applied" },
  { name: "Sadia R.", dist: "0.5km", score: 97, status: "accepted" },
];

export function HeroDashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative mx-auto max-w-lg"
    >
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-2xl" />
      <div className="relative glass rounded-2xl border shadow-2xl overflow-hidden">
        <div className="flex items-center gap-2 border-b px-4 py-3 bg-muted/50">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-400" />
            <div className="h-3 w-3 rounded-full bg-amber-400" />
            <div className="h-3 w-3 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs text-muted-foreground ml-2">Café 71 — Emergency Shift</span>
          <Badge variant="urgent" className="ml-auto text-[10px]">URGENT</Badge>
        </div>
        <div className="p-4 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h4 className="font-semibold">Waiter — Weekend Rush</h4>
              <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> 6PM–11PM</span>
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> Dhanmondi</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-primary">৳1,200</p>
              <p className="text-xs text-muted-foreground">per shift</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-amber-500/10 border border-amber-500/20 px-3 py-2">
            <Zap className="h-4 w-4 text-amber-500" />
            <span className="text-xs font-medium text-amber-600 dark:text-amber-400">3 applicants in last 8 minutes</span>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <Users className="h-3 w-3" /> Live Applicants
            </p>
            {mockApplicants.map((a, i) => (
              <motion.div
                key={a.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.2 }}
                className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                    {a.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{a.name}</p>
                    <p className="text-[10px] text-muted-foreground">{a.dist} · {a.score}% reliable</p>
                  </div>
                </div>
                <Badge variant={a.status === "accepted" ? "success" : "secondary"} className="text-[10px]">
                  {a.status === "accepted" ? "✓ Accepted" : "Applied"}
                </Badge>
              </motion.div>
            ))}
          </div>
          <motion.div
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="rounded-lg bg-primary text-primary-foreground text-center py-2 text-sm font-medium"
          >
            Fill time: 14 min avg
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
