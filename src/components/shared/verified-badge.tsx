import { BadgeCheck, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function VerifiedBadge({ type = "worker" }: { type?: "worker" | "business" | "student" }) {
  const labels = {
    worker: "Verified Worker",
    business: "Verified Business",
    student: "Verified Student",
  };
  return (
    <Badge variant="success" className="gap-1">
      <BadgeCheck className="h-3 w-3" />
      {labels[type]}
    </Badge>
  );
}

export function ReliabilityScore({ score }: { score: number }) {
  const color = score >= 95 ? "text-emerald-500" : score >= 85 ? "text-amber-500" : "text-red-500";
  return (
    <div className="flex items-center gap-1.5 text-sm">
      <Shield className={`h-4 w-4 ${color}`} />
      <span className={`font-semibold ${color}`}>{score}%</span>
      <span className="text-muted-foreground">reliability</span>
    </div>
  );
}
