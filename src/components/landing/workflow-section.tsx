"use client";

import { motion } from "framer-motion";
import {
  FileText,
  UserPlus,
  CheckCircle,
  LogIn,
  Banknote,
  ArrowRight,
} from "lucide-react";

const steps = [
  { icon: FileText, label: "Restaurant Posts Shift", desc: "Emergency shift posted in 30 seconds" },
  { icon: UserPlus, label: "Worker Applies", desc: "Nearby verified workers notified instantly" },
  { icon: CheckCircle, label: "Restaurant Accepts", desc: "Review ratings, reliability, distance" },
  { icon: LogIn, label: "Worker Checks In", desc: "GPS-verified arrival confirmation" },
  { icon: Banknote, label: "Payment Released", desc: "Escrow released after shift completion" },
];

export function WorkflowSection() {
  return (
    <section id="solution" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider">How it works</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
            From emergency post to payment in under 1 hour
          </h2>
          <p className="mt-4 text-muted-foreground">
            Real-time marketplace flow — not a job board. Every step is tracked, verified, and escrow-protected.
          </p>
        </div>

        <div className="mt-16 overflow-x-auto pb-4">
          <div className="flex items-start min-w-[800px] lg:min-w-0 justify-between gap-2 px-4">
            {steps.map((step, i) => (
              <div key={step.label} className="flex items-center flex-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex flex-col items-center text-center flex-1"
                >
                  <div className="relative">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
                      <step.icon className="h-6 w-6 text-primary" />
                    </div>
                    {i < steps.length - 1 && (
                      <motion.div
                        className="absolute -right-8 top-1/2 hidden lg:block"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                      >
                        <ArrowRight className="h-5 w-5 text-primary/50" />
                      </motion.div>
                    )}
                  </div>
                  <h3 className="mt-4 text-sm font-semibold max-w-[120px]">{step.label}</h3>
                  <p className="mt-1 text-xs text-muted-foreground max-w-[140px]">{step.desc}</p>
                </motion.div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block w-full max-w-[40px] h-0.5 bg-gradient-to-r from-primary/50 to-primary/10 mx-1 mt-7" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
