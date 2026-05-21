"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Briefcase,
  Wallet,
  Bell,
  BarChart3,
  Users,
  Shield,
  Map,
  AlertTriangle,
  ChevronLeft,
} from "lucide-react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";
import { LiveActivityTicker } from "./live-activity-ticker";

type DashboardType = "business" | "worker" | "admin";

const navConfig: Record<DashboardType, { href: string; label: string; icon: React.ElementType }[]> = {
  business: [
    { href: "/business", label: "Overview", icon: LayoutDashboard },
    { href: "/business#shifts", label: "Shifts", icon: Briefcase },
    { href: "/business#payments", label: "Payments", icon: Wallet },
    { href: "/business#analytics", label: "Analytics", icon: BarChart3 },
  ],
  worker: [
    { href: "/worker", label: "Overview", icon: LayoutDashboard },
    { href: "/worker#shifts", label: "Nearby Shifts", icon: Briefcase },
    { href: "/worker#wallet", label: "Wallet", icon: Wallet },
    { href: "/worker#history", label: "History", icon: BarChart3 },
  ],
  admin: [
    { href: "/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/admin#analytics", label: "Analytics", icon: BarChart3 },
    { href: "/admin#fraud", label: "Fraud Monitor", icon: AlertTriangle },
    { href: "/admin#verification", label: "Verification", icon: Shield },
    { href: "/admin#disputes", label: "Disputes", icon: Users },
    { href: "/admin#heatmap", label: "Heatmap", icon: Map },
  ],
};

export function DashboardLayout({
  type,
  title,
  subtitle,
  children,
  actions,
}: {
  type: DashboardType;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}) {
  const pathname = usePathname();
  const nav = navConfig[type];

  return (
    <div className="min-h-screen bg-background">
      <LiveActivityTicker />
      <aside className="fixed left-0 top-7 z-40 hidden h-[calc(100vh-1.75rem)] w-64 border-r bg-card lg:block">
        <div className="flex h-16 items-center border-b px-6">
          <Logo />
        </div>
        <nav className="space-y-1 p-4">
          <Link href="/" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted mb-4">
            <ChevronLeft className="h-4 w-4" />
            Back to site
          </Link>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                pathname === item.href.split("#")[0]
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="rounded-xl bg-primary/5 border border-primary/20 p-4">
            <p className="text-xs font-medium text-primary">Live Marketplace</p>
            <p className="text-xs text-muted-foreground mt-1">142 shifts active now</p>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-7 z-30 flex h-16 items-center justify-between border-b bg-background/80 backdrop-blur-xl px-4 sm:px-6">
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="hidden lg:block">
            <h1 className="text-lg font-semibold">{title}</h1>
            {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-2">
            {actions}
            <ThemeToggle />
            <button className="relative rounded-lg p-2 hover:bg-muted">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <div className="lg:hidden mb-6">
            <h1 className="text-xl font-semibold">{title}</h1>
            {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
          </div>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            {children}
          </motion.div>
        </main>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-40 flex border-t bg-card lg:hidden">
        {nav.slice(0, 4).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-1 flex-col items-center gap-1 py-3 text-xs",
              pathname === item.href.split("#")[0] ? "text-primary" : "text-muted-foreground"
            )}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="h-16 lg:hidden" />
    </div>
  );
}
