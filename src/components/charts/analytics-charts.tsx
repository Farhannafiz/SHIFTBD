"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { chartData } from "@/lib/mock-data";

const tooltipStyle = {
  backgroundColor: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "8px",
  fontSize: "12px",
};

export function StaffingTrendsChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={chartData.staffingTrends}>
        <defs>
          <linearGradient id="fillShifts" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#0066ff" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#0066ff" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="month" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} />
        <Tooltip contentStyle={tooltipStyle} />
        <Area type="monotone" dataKey="shifts" stroke="#0066ff" fill="url(#fillShifts)" name="Posted" />
        <Area type="monotone" dataKey="filled" stroke="#10b981" fill="transparent" name="Filled" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function PeakHoursChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={chartData.peakHours}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="hour" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} />
        <Tooltip contentStyle={tooltipStyle} />
        <Bar dataKey="demand" fill="#0066ff" radius={[4, 4, 0, 0]} name="Demand" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function NoShowChart() {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={chartData.noShowRate}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="week" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} unit="%" />
        <Tooltip contentStyle={tooltipStyle} />
        <Line type="monotone" dataKey="rate" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} name="No-show %" />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function FillSuccessChart() {
  return (
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={chartData.fillSuccess}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="week" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} unit="%" domain={[80, 100]} />
        <Tooltip contentStyle={tooltipStyle} />
        <Line type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} name="Fill %" />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function GMVChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={chartData.dailyGMV}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="day" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `৳${(v / 1000).toFixed(0)}k`} />
        <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [`৳${v.toLocaleString()}`, "GMV"]} />
        <Bar dataKey="gmv" fill="#0066ff" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function CompletionRateChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={chartData.completionRate}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="day" tick={{ fontSize: 11 }} />
        <YAxis domain={[90, 100]} tick={{ fontSize: 11 }} unit="%" />
        <Tooltip contentStyle={tooltipStyle} />
        <Line type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function CityActivityChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={chartData.cityActivity} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis type="number" tick={{ fontSize: 11 }} />
        <YAxis dataKey="city" type="category" tick={{ fontSize: 11 }} width={90} />
        <Tooltip contentStyle={tooltipStyle} />
        <Bar dataKey="shifts" fill="#0066ff" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function WorkerGrowthChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={chartData.workerGrowth}>
        <defs>
          <linearGradient id="workerGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="month" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} />
        <Tooltip contentStyle={tooltipStyle} />
        <Area type="monotone" dataKey="workers" stroke="#10b981" fill="url(#workerGrad)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
