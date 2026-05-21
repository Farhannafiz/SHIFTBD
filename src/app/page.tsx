"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Users,
  Clock,
  TrendingDown,
  Calendar,
  XCircle,
  GraduationCap,
  Play,
  Star,
  Check,
  Zap,
  Shield,
  Timer,
} from "lucide-react";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { HeroDashboardMockup } from "@/components/landing/hero-dashboard-mockup";
import { WorkflowSection } from "@/components/landing/workflow-section";
import { IPhoneMockup } from "@/components/landing/iphone-mockup";
import { LiveCounter } from "@/components/shared/live-counter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MARKETPLACE_STATS, testimonials } from "@/lib/mock-data";

const problems = [
  { icon: XCircle, title: "Staff absent", metric: "23%", desc: "of shifts affected monthly" },
  { icon: Calendar, title: "Weekend rush", metric: "3.2x", desc: "demand spike Fri–Sun" },
  { icon: Clock, title: "Last-minute cancel", metric: "41%", desc: "happen under 2 hours" },
  { icon: TrendingDown, title: "Revenue lost", metric: "৳45K", desc: "avg per no-show night" },
  { icon: GraduationCap, title: "Students need income", metric: "68%", desc: "want flexible work" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 hero-glow overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Badge variant="secondary" className="mb-4">
                <Zap className="h-3 w-3 mr-1" /> Bangladesh&apos;s real-time workforce marketplace
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                Find verified staff in{" "}
                <span className="gradient-text">under 1 hour</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-xl">
                Restaurants instantly hire temporary workers while students and gig workers earn flexibly — same-day payment, verified trust scores.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/business">
                  <Button size="lg" className="gap-2">
                    Find Workers <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/worker">
                  <Button size="lg" variant="outline">
                    Start Working
                  </Button>
                </Link>
                <Link href="/business">
                  <Button size="lg" variant="ghost" className="gap-2">
                    <Play className="h-4 w-4" /> Watch Demo
                  </Button>
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Shield className="h-4 w-4 text-primary" /> NID Verified</span>
                <span className="flex items-center gap-1"><Timer className="h-4 w-4 text-primary" /> 14 min avg fill</span>
              </div>
            </motion.div>
            <HeroDashboardMockup />
          </div>
        </div>
      </section>

      {/* Problem */}
      <section id="problem" className="py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider">The problem</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">Restaurants lose money. Students need income.</h2>
            <p className="mt-4 text-muted-foreground">
              Operational staffing crises during rush hours, Ramadan, Eid, and weekends cost Bangladesh&apos;s F&B sector millions.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {problems.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardContent className="p-5">
                    <div className="rounded-lg bg-destructive/10 p-2.5 w-fit">
                      <p.icon className="h-5 w-5 text-destructive" />
                    </div>
                    <p className="mt-4 text-2xl font-bold">{p.metric}</p>
                    <h3 className="mt-1 font-semibold">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WorkflowSection />

      {/* Stats */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Shifts completed", value: MARKETPLACE_STATS.shiftsCompleted, suffix: "+" },
              { label: "Verified workers", value: MARKETPLACE_STATS.verifiedWorkers, suffix: "+" },
              { label: "Restaurants", value: MARKETPLACE_STATS.restaurants, suffix: "+" },
              { label: "Avg replacement time", value: MARKETPLACE_STATS.avgReplacementMinutes, suffix: " min", prefix: "" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center rounded-2xl border bg-card p-8 shadow-sm"
              >
                <p className="text-3xl sm:text-4xl font-bold text-primary">
                  <LiveCounter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="overflow-hidden">
              <div className="bg-primary/5 border-b px-6 py-4 flex items-center gap-3">
                <Building2 className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-bold">For Businesses</h3>
              </div>
              <CardContent className="p-6 space-y-4">
                {["Instant replacement staff", "Reduce operational downtime", "Verified workers with trust scores", "Real-time staffing dashboard"].map((b) => (
                  <div key={b} className="flex items-center gap-3">
                    <div className="rounded-full bg-primary/10 p-1"><Check className="h-4 w-4 text-primary" /></div>
                    <span>{b}</span>
                  </div>
                ))}
                <Link href="/business"><Button className="mt-4 w-full">Open Business Dashboard</Button></Link>
              </CardContent>
            </Card>
            <Card className="overflow-hidden">
              <div className="bg-emerald-500/5 border-b px-6 py-4 flex items-center gap-3">
                <Users className="h-6 w-6 text-emerald-500" />
                <h3 className="text-xl font-bold">For Workers</h3>
              </div>
              <CardContent className="p-6 space-y-4">
                {["Flexible income on your schedule", "Same-day bKash & Nagad payout", "Build reputation & reliability score", "Work anytime — weekends, Ramadan, events"].map((b) => (
                  <div key={b} className="flex items-center gap-3">
                    <div className="rounded-full bg-emerald-500/10 p-1"><Check className="h-4 w-4 text-emerald-500" /></div>
                    <span>{b}</span>
                  </div>
                ))}
                <Link href="/worker"><Button className="mt-4 w-full" variant="outline">Open Worker Dashboard</Button></Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Trusted by Dhaka&apos;s best operators</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-muted-foreground italic">&ldquo;{t.quote}&rdquo;</p>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-sm">{t.avatar}</div>
                      <div>
                        <p className="font-semibold">{t.name}</p>
                        <p className="text-sm text-muted-foreground">{t.role}, {t.company}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile preview */}
      <section className="py-24 bg-muted/30 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">Work from your pocket</h2>
            <p className="mt-4 text-muted-foreground">Mobile-first experience for workers on the go</p>
          </div>
          <div className="flex justify-center gap-8 sm:gap-16 flex-wrap">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <IPhoneMockup variant="worker" />
              <p className="text-center mt-4 text-sm font-medium">Worker Dashboard</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <IPhoneMockup variant="shifts" />
              <p className="text-center mt-4 text-sm font-medium">Shift Browsing</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-3xl font-bold">Simple, transparent pricing</h2>
            <p className="mt-4 text-muted-foreground">Pay only when you hire. No monthly fees.</p>
            <Card className="mt-10 border-primary/30 shadow-lg">
              <CardContent className="p-8">
                <p className="text-5xl font-bold text-primary">15%</p>
                <p className="text-lg font-medium mt-2">platform commission per shift</p>
                <ul className="mt-8 space-y-3 text-left text-muted-foreground">
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> No monthly subscription</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Escrow-protected payments</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Verified worker matching</li>
                  <li className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Dispute resolution included</li>
                </ul>
                <Link href="/business"><Button size="lg" className="mt-8 w-full">Get Started Free</Button></Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">Bangladesh&apos;s future workforce infrastructure</h2>
          <p className="mt-4 opacity-90 max-w-xl mx-auto">Join 850+ restaurants and 3,500+ verified workers building the real-time labor marketplace.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/business"><Button size="lg" variant="secondary">For Restaurants</Button></Link>
            <Link href="/worker"><Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">For Workers</Button></Link>
            <Link href="/admin"><Button size="lg" variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10">Admin Demo</Button></Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
