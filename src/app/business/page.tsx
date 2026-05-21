"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Users,
  Timer,
  Wallet,
  MapPin,
  Clock,
  Activity,
} from "lucide-react";
import { DashboardLayout } from "@/components/shared/dashboard-layout";
import { StatCard } from "@/components/shared/stat-card";
import { WorkerApplicantCard } from "@/components/shared/worker-applicant-card";
import { ShiftTimeline } from "@/components/shared/shift-timeline";
import { CreateShiftModal } from "@/components/business/create-shift-modal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import {
  StaffingTrendsChart,
  PeakHoursChart,
  NoShowChart,
  FillSuccessChart,
} from "@/components/charts/analytics-charts";
import { activeShifts, activityFeed, payments } from "@/lib/mock-data";
import { formatCurrency, cn } from "@/lib/utils";
import type { Shift, Worker } from "@/lib/types";

const urgencyVariant = {
  normal: "secondary" as const,
  urgent: "warning" as const,
  emergency: "urgent" as const,
};

export default function BusinessDashboard() {
  const [loading, setLoading] = useState(true);
  const [shifts, setShifts] = useState(activeShifts);
  const [selectedShift, setSelectedShift] = useState<Shift>(activeShifts[0]);
  const [applicants, setApplicants] = useState<Worker[]>(activeShifts[0].applicants);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  const handleAccept = (workerId: string) => {
    setApplicants((prev) => prev.filter((w) => w.id !== workerId));
    setShifts((prev) =>
      prev.map((s) =>
        s.id === selectedShift.id
          ? { ...s, workersFilled: s.workersFilled + 1, status: "accepted" as const }
          : s
      )
    );
  };

  if (loading) {
    return (
      <DashboardLayout type="business" title="Café 71 Dhanmondi" subtitle="Business Dashboard">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
        <Skeleton className="mt-6 h-64 rounded-xl" />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      type="business"
      title="Café 71 Dhanmondi"
      subtitle="Business Dashboard · Dhanmondi"
      actions={<CreateShiftModal />}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Active Shifts" value={3} icon={Briefcase} trend={{ value: "+1 today", positive: true }} />
        <StatCard title="Workers Hired Today" value={4} icon={Users} trend={{ value: "+2 vs yesterday", positive: true }} />
        <StatCard title="Avg Fill Time" value="14 min" icon={Timer} trend={{ value: "-3 min", positive: true }} />
        <StatCard title="Monthly Spending" value={formatCurrency(28400)} icon={Wallet} subtitle="15% platform fee included" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6" id="shifts">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Active Shifts</CardTitle>
              <CreateShiftModal />
            </CardHeader>
            <CardContent className="space-y-4">
              {shifts.map((shift) => (
                <motion.div
                  key={shift.id}
                  layout
                  onClick={() => {
                    setSelectedShift(shift);
                    setApplicants(shift.applicants);
                  }}
                  className={cn(
                    "rounded-xl border p-4 cursor-pointer transition-all hover:shadow-md",
                    selectedShift.id === shift.id && "border-primary ring-2 ring-primary/20"
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{shift.title}</h4>
                        <Badge variant={urgencyVariant[shift.urgency]}>{shift.urgency}</Badge>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{shift.time}</span>
                        <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{shift.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">{formatCurrency(shift.pay)}</p>
                      <p className="text-xs text-muted-foreground">{shift.workersFilled}/{shift.workersNeeded} filled</p>
                    </div>
                  </div>
                  <Progress value={(shift.workersFilled / shift.workersNeeded) * 100} className="mt-3 h-2" />
                  <div className="mt-2 flex flex-wrap gap-1">
                    {shift.tags.map((t) => (
                      <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>
                    ))}
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Applicants — {selectedShift.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {applicants.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="h-10 w-10 mx-auto mb-2 opacity-40" />
                  <p>All positions filled!</p>
                </div>
              ) : (
                applicants.map((w) => (
                  <WorkerApplicantCard key={w.id} worker={w} onAccept={() => handleAccept(w.id)} />
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Shift Progress</CardTitle></CardHeader>
            <CardContent>
              <ShiftTimeline currentStatus={selectedShift.status === "filling" ? "accepted" : selectedShift.status} />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Activity className="h-4 w-4 text-primary" /> Live Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 max-h-[320px] overflow-y-auto">
              {activityFeed.map((a) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex gap-3 text-sm"
                >
                  <div className={cn(
                    "mt-1 h-2 w-2 rounded-full shrink-0",
                    a.type === "apply" && "bg-blue-500",
                    a.type === "checkin" && "bg-amber-500",
                    a.type === "complete" && "bg-emerald-500",
                    a.type === "payment" && "bg-purple-500",
                    a.type === "system" && "bg-muted-foreground"
                  )} />
                  <div>
                    <p>{a.message}</p>
                    <p className="text-xs text-muted-foreground">{a.time}</p>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          <Card id="payments">
            <CardHeader><CardTitle className="text-base">Payments</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {payments.map((p) => (
                <div key={p.id} className="flex justify-between items-center text-sm">
                  <div>
                    <p className="font-medium">{p.worker}</p>
                    <p className="text-xs text-muted-foreground">Fee: {formatCurrency(p.fee)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatCurrency(p.amount)}</p>
                    <Badge variant={p.status === "completed" ? "success" : p.status === "escrow" ? "warning" : "secondary"} className="text-[10px]">
                      {p.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-8" id="analytics">
        <h2 className="text-lg font-semibold mb-4">Restaurant Analytics</h2>
        <Tabs defaultValue="trends">
          <TabsList>
            <TabsTrigger value="trends">Staffing Trends</TabsTrigger>
            <TabsTrigger value="peak">Peak Hours</TabsTrigger>
            <TabsTrigger value="noshow">No-Show Rate</TabsTrigger>
            <TabsTrigger value="fill">Fill Success</TabsTrigger>
          </TabsList>
          <TabsContent value="trends"><Card className="mt-4 p-4"><StaffingTrendsChart /></Card></TabsContent>
          <TabsContent value="peak"><Card className="mt-4 p-4"><PeakHoursChart /></Card></TabsContent>
          <TabsContent value="noshow"><Card className="mt-4 p-4"><NoShowChart /></Card></TabsContent>
          <TabsContent value="fill"><Card className="mt-4 p-4"><FillSuccessChart /></Card></TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
