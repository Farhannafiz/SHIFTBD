"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  DollarSign,
  Users,
  Building2,
  AlertTriangle,
  Shield,
  BadgeCheck,
  MapPin,
} from "lucide-react";
import { DashboardLayout } from "@/components/shared/dashboard-layout";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  GMVChart,
  CompletionRateChart,
  CityActivityChart,
  WorkerGrowthChart,
} from "@/components/charts/analytics-charts";
import { adminStats, disputes, heatmapCities } from "@/lib/mock-data";
import { formatCurrency, cn } from "@/lib/utils";

const verifications = [
  { type: "NID Verification", pending: 12, approved: 2840, icon: Shield },
  { type: "Student Verification", pending: 8, approved: 1920, icon: BadgeCheck },
  { type: "Restaurant Verification", pending: 3, approved: 847, icon: Building2 },
];

const fraudAlerts = [
  { id: 1, message: "Worker no-show: Imran C. — Café 71 shift", severity: "high" },
  { id: 2, message: "Suspicious multiple accounts from same device", severity: "medium" },
  { id: 3, message: "Flagged: 3 cancellations in 24hrs — User #4521", severity: "medium" },
];

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
    return (
      <DashboardLayout type="admin" title="Platform Admin" subtitle="ShiftBD Operations">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout type="admin" title="Platform Admin" subtitle="ShiftBD Operations Center">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Active Shifts" value={adminStats.activeShifts} icon={Briefcase} trend={{ value: "+23 today", positive: true }} />
        <StatCard title="Revenue Today" value={formatCurrency(adminStats.revenueToday)} icon={DollarSign} trend={{ value: "+12% vs avg", positive: true }} />
        <StatCard title="Active Workers" value={adminStats.activeWorkers} icon={Users} trend={{ value: "+45 online", positive: true }} />
        <StatCard title="Active Restaurants" value={adminStats.activeRestaurants} icon={Building2} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2" id="analytics">
        <Card>
          <CardHeader><CardTitle>Daily GMV</CardTitle></CardHeader>
          <CardContent><GMVChart /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Shift Completion Rate</CardTitle></CardHeader>
          <CardContent><CompletionRateChart /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>City-wise Activity</CardTitle></CardHeader>
          <CardContent><CityActivityChart /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Worker Growth</CardTitle></CardHeader>
          <CardContent><WorkerGrowthChart /></CardContent>
        </Card>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <Card id="fraud" className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertTriangle className="h-5 w-5 text-amber-500" /> Fraud & No-Show
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {fraudAlerts.map((a) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={cn(
                  "rounded-lg border p-3 text-sm",
                  a.severity === "high" ? "border-red-500/30 bg-red-500/5" : "border-amber-500/30 bg-amber-500/5"
                )}
              >
                <Badge variant={a.severity === "high" ? "urgent" : "warning"} className="mb-2 text-[10px]">
                  {a.severity}
                </Badge>
                <p>{a.message}</p>
              </motion.div>
            ))}
          </CardContent>
        </Card>

        <Card id="verification" className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Shield className="h-5 w-5 text-primary" /> Verification System
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {verifications.map((v) => (
              <div key={v.type}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <v.icon className="h-4 w-4 text-primary" />
                    {v.type}
                  </div>
                  <Badge variant="outline" className="text-[10px]">{v.pending} pending</Badge>
                </div>
                <Progress value={(v.approved / (v.approved + v.pending)) * 100} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">{v.approved.toLocaleString()} verified</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card id="disputes" className="lg:col-span-1">
          <CardHeader><CardTitle className="text-base">Dispute Management</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {disputes.map((d) => (
              <div key={d.id} className="rounded-lg border p-3 text-sm">
                <div className="flex justify-between items-start">
                  <p className="font-medium">{d.type}</p>
                  <Badge
                    variant={d.status === "resolved" ? "success" : d.status === "open" ? "urgent" : "warning"}
                    className="text-[10px]"
                  >
                    {d.status}
                  </Badge>
                </div>
                <p className="text-muted-foreground mt-1">{d.parties}</p>
                <p className="text-xs text-muted-foreground mt-1">{d.date}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8" id="heatmap">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" /> Bangladesh Staffing Heatmap
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {heatmapCities.map((city) => (
              <motion.div
                key={city.name}
                whileHover={{ scale: 1.02 }}
                className="rounded-xl border p-4 relative overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-20"
                  style={{ background: `linear-gradient(135deg, hsl(217 91% 60% / ${city.intensity / 100}), transparent)` }}
                />
                <div className="relative">
                  <p className="font-semibold">{city.name}</p>
                  <p className="text-2xl font-bold text-primary mt-1">{city.shifts}</p>
                  <p className="text-xs text-muted-foreground">shifts this week</p>
                  <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${city.intensity}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">{city.intensity}% demand intensity</p>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Dhaka metro areas show highest density — Dhanmondi, Gulshan, and Banani lead weekly shift volume
          </p>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
