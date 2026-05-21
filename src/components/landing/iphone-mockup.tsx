"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function IPhoneMockup({ variant = "worker" }: { variant?: "worker" | "shifts" }) {
  const content =
    variant === "worker"
      ? {
          title: "Earnings This Week",
          amount: "৳4,250",
          items: [
            { label: "Completed", value: "6 shifts" },
            { label: "Rating", value: "4.9 ★" },
            { label: "Reliability", value: "98%" },
          ],
        }
      : {
          title: "Nearby Shifts",
          amount: "3 urgent",
          items: [
            { name: "Café 71", pay: "৳1,200", dist: "0.8km", urgent: true },
            { name: "Spice Route", pay: "৳900", dist: "1.2km", urgent: false },
          ],
        };

  return (
    <div className="relative mx-auto w-[220px]">
      <div className="rounded-[2.5rem] border-[6px] border-zinc-800 bg-zinc-900 p-2 shadow-2xl">
        <div className="absolute top-4 left-1/2 -translate-x-1/2 h-5 w-20 rounded-full bg-zinc-800 z-10" />
        <div className="rounded-[2rem] bg-background overflow-hidden aspect-[9/19]">
          <div className="p-4 pt-8 h-full flex flex-col">
            <p className="text-[10px] text-muted-foreground">ShiftBD</p>
            <h4 className="text-sm font-bold mt-1">{content.title}</h4>
            <p className="text-xl font-bold text-primary mt-1">{content.amount}</p>
            <div className="mt-4 space-y-2 flex-1">
              {variant === "worker"
                ? (content.items as { label: string; value: string }[]).map((item) => (
                    <div key={item.label} className="flex justify-between text-xs rounded-lg bg-muted/50 px-3 py-2">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-semibold">{item.value}</span>
                    </div>
                  ))
                : (content.items as { name: string; pay: string; dist: string; urgent: boolean }[]).map((item) => (
                    <motion.div
                      key={item.name}
                      whileHover={{ scale: 1.02 }}
                      className="rounded-lg border p-2.5 text-xs"
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-semibold">{item.name}</span>
                        {item.urgent && <Badge variant="urgent" className="text-[8px] px-1">URGENT</Badge>}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-muted-foreground">
                        <span className="font-bold text-primary">{item.pay}</span>
                        <span className="flex items-center gap-0.5"><MapPin className="h-2.5 w-2.5" />{item.dist}</span>
                      </div>
                      <button className="mt-2 w-full rounded-md bg-primary text-primary-foreground py-1 text-[10px] font-medium">
                        Apply Now
                      </button>
                    </motion.div>
                  ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
