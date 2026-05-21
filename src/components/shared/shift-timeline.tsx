"use client";

import { motion } from "framer-motion";
import { Check, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ShiftStatus } from "@/lib/types";

const steps: { status: ShiftStatus; label: string }[] = [
  { status: "accepted", label: "Accepted" },
  { status: "traveling", label: "Traveling" },
  { status: "checked_in", label: "Checked In" },
  { status: "working", label: "Working" },
  { status: "completed", label: "Completed" },
  { status: "payment_released", label: "Payment Released" },
];

const statusOrder: ShiftStatus[] = ["accepted", "traveling", "checked_in", "working", "completed", "payment_released"];

export function ShiftTimeline({ currentStatus }: { currentStatus: ShiftStatus }) {
  const currentIndex = statusOrder.indexOf(currentStatus);

  return (
    <div className="flex items-center gap-0 overflow-x-auto pb-2">
      {steps.map((step, i) => {
        const done = i <= currentIndex;
        const active = i === currentIndex;
        return (
          <div key={step.status} className="flex items-center shrink-0">
            <div className="flex flex-col items-center gap-1.5 min-w-[80px]">
              <motion.div
                initial={false}
                animate={{ scale: active ? 1.1 : 1 }}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors",
                  done ? "border-primary bg-primary text-primary-foreground" : "border-muted bg-muted",
                  active && "ring-4 ring-primary/20"
                )}
              >
                {done ? <Check className="h-4 w-4" /> : <Circle className="h-3 w-3 text-muted-foreground" />}
              </motion.div>
              <span className={cn("text-xs text-center", done ? "text-foreground font-medium" : "text-muted-foreground")}>
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={cn("h-0.5 w-8 sm:w-12 mx-1", i < currentIndex ? "bg-primary" : "bg-muted")} />
            )}
          </div>
        );
      })}
    </div>
  );
}
