"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DollarSign,
  Briefcase,
  Star,
  Shield,
  MapPin,
  Clock,
  Bookmark,
  Bell,
  Wallet,
  TrendingUp,
  CheckCircle,
} from "lucide-react";
import { DashboardLayout } from "@/components/shared/dashboard-layout";
import { StatCard } from "@/components/shared/stat-card";
import { VerifiedBadge, ReliabilityScore } from "@/components/shared/verified-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { nearbyShifts, shiftHistory, walletTransactions, workerNotifications } from "@/lib/mock-data";
import { formatCurrency, cn } from "@/lib/utils";
import { toast } from "sonner";

const urgencyColors = {
  emergency: "urgent",
  urgent: "warning",
  normal: "secondary",
} as const;

export default function WorkerDashboard() {
  const [loading, setLoading] = useState(true);
  const [available, setAvailable] = useState(true);
  const [saved, setSaved] = useState<string[]>([]);
  const [applied, setApplied] = useState<string[]>([]);
  const [shifts] = useState(nearbyShifts);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      toast.info("New urgent shift nearby!", {
        description: "Waiter at Café 71 — 0.8 km, ৳1,200",
        duration: 3000,
      });
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  if (loading) {
    return (
      <DashboardLayout type="worker" title="Rafi Ahmed" subtitle="Verified Worker">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout type="worker" title="Rafi Ahmed" subtitle="Verified Student · Dhanmondi">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Earnings This Week" value={formatCurrency(4250)} icon={DollarSign} trend={{ value: "+18% vs last week", positive: true }} />
        <StatCard title="Completed Shifts" value={47} icon={Briefcase} trend={{ value: "+3 this week", positive: true }} />
        <StatCard title="Rating" value="4.9 ★" icon={Star} />
        <StatCard title="Reliability Score" value="98%" icon={Shield} trend={{ value: "Top 5%", positive: true }} />
      </div>

      <Card className="mt-6">
        <CardContent className="p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={cn("h-3 w-3 rounded-full", available ? "bg-emerald-500 animate-pulse" : "bg-muted-foreground")} />
            <div>
              <Label htmlFor="availability" className="font-semibold">Available Today</Label>
              <p className="text-xs text-muted-foreground">Workers nearby see you first</p>
            </div>
            <Switch id="availability" checked={available} onCheckedChange={setAvailable} />
          </div>
          <div className="flex gap-2">
            <Badge variant={available ? "success" : "secondary"}>{available ? "Available" : "Busy"}</Badge>
            <Badge variant="outline">Weekend Only</Badge>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4" id="shifts">
          <h2 className="text-lg font-semibold">Nearby Shifts</h2>
          <AnimatePresence>
            {shifts.map((shift, i) => (
              <motion.div
                key={shift.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-semibold text-lg">{shift.restaurant}</h4>
                          <Badge variant={urgencyColors[shift.urgency]}>{shift.urgency}</Badge>
                        </div>
                        <p className="text-primary font-medium">{shift.title}</p>
                        <div className="mt-2 flex flex-wrap gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{shift.distance}</span>
                          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{shift.time}</span>
                          <span>{shift.duration}</span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {shift.tags.map((t) => (
                            <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>
                          ))}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{formatCurrency(shift.pay)}</p>
                        <p className="text-xs text-muted-foreground">per shift</p>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button
                        className="flex-1"
                        disabled={applied.includes(shift.id)}
                        onClick={() => {
                          setApplied((p) => [...p, shift.id]);
                          toast.success("Application sent!", { description: `${shift.restaurant} notified instantly.` });
                        }}
                      >
                        {applied.includes(shift.id) ? (
                          <><CheckCircle className="h-4 w-4 mr-1" /> Applied</>
                        ) : (
                          "Apply Now"
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => {
                          setSaved((p) => (p.includes(shift.id) ? p.filter((id) => id !== shift.id) : [...p, shift.id]));
                          toast.info(saved.includes(shift.id) ? "Removed from saved" : "Shift saved");
                        }}
                      >
                        <Bookmark className={cn("h-4 w-4", saved.includes(shift.id) && "fill-primary text-primary")} />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="space-y-6">
          <Card id="wallet">
            <CardHeader><CardTitle className="flex items-center gap-2"><Wallet className="h-5 w-5" /> Wallet</CardTitle></CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{formatCurrency(3250)}</p>
              <p className="text-sm text-muted-foreground">Available balance</p>
              <p className="mt-2 text-sm"><span className="text-amber-500 font-medium">{formatCurrency(1200)}</span> pending payout</p>
              <div className="mt-4 flex gap-2">
                <Button className="flex-1" size="sm" onClick={() => toast.success("Withdrawal initiated via bKash")}>bKash</Button>
                <Button className="flex-1" size="sm" variant="outline" onClick={() => toast.success("Withdrawal initiated via Nagad")}>Nagad</Button>
              </div>
              <div className="mt-4 space-y-2 max-h-40 overflow-y-auto">
                {walletTransactions.slice(0, 4).map((t) => (
                  <div key={t.id} className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{t.type} {t.method && `· ${t.method}`}</span>
                    <span className={cn("font-medium", t.type === "withdrawal" ? "text-red-500" : "text-emerald-500")}>
                      {t.type === "withdrawal" ? "-" : "+"}{formatCurrency(t.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Reputation</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <ReliabilityScore score={98} />
              <div>
                <div className="flex justify-between text-sm mb-1"><span>Attendance rate</span><span className="font-medium">97%</span></div>
                <Progress value={97} />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1"><span>Repeat hire rate</span><span className="font-medium">82%</span></div>
                <Progress value={82} />
              </div>
              <VerifiedBadge type="student" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Bell className="h-4 w-4" /> Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 max-h-[240px] overflow-y-auto">
              {workerNotifications.map((n) => (
                <div key={n.id} className={cn("rounded-lg p-3 text-sm", !n.read && "bg-primary/5 border border-primary/20")}>
                  <p className="font-medium">{n.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{n.time}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-8" id="history">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><TrendingUp className="h-5 w-5" /> Shift History</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {shiftHistory.map((h) => (
            <Card key={h.id}>
              <CardContent className="p-4 flex justify-between items-center">
                <div>
                  <p className="font-semibold">{h.restaurant}</p>
                  <p className="text-sm text-muted-foreground">{h.role} · {h.date}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {Array.from({ length: h.rating }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary">{formatCurrency(h.earnings)}</p>
                  {h.tip > 0 && <p className="text-xs text-emerald-500">+{formatCurrency(h.tip)} tip</p>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
