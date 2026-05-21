"use client";

import { motion } from "framer-motion";
import { MapPin, Star, MessageCircle } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { VerifiedBadge, ReliabilityScore } from "./verified-badge";
import type { Worker } from "@/lib/types";
import { toast } from "sonner";

export function WorkerApplicantCard({ worker, onAccept, onReject }: { worker: Worker; onAccept?: () => void; onReject?: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="rounded-xl border bg-card p-4 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex gap-4">
        <Avatar className="h-12 w-12">
          <AvatarFallback className="text-sm">{worker.avatar}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-semibold">{worker.name}</h4>
            {worker.verifiedStudent && <VerifiedBadge type="student" />}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {worker.rating}
            </span>
            <span>{worker.completedShifts} shifts</span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {worker.distance}
            </span>
          </div>
          <div className="mt-2">
            <ReliabilityScore score={worker.reliabilityScore} />
          </div>
          {worker.expectedArrival && (
            <p className="mt-2 text-xs text-primary font-medium">ETA: {worker.expectedArrival}</p>
          )}
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <Button
          size="sm"
          className="flex-1"
          onClick={() => {
            onAccept?.();
            toast.success(`${worker.name} accepted!`, { description: "Worker notified and en route." });
          }}
        >
          Accept
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            onReject?.();
            toast.info(`${worker.name} declined`);
          }}
        >
          Reject
        </Button>
        <Button size="icon" variant="ghost" aria-label="Message">
          <MessageCircle className="h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}
