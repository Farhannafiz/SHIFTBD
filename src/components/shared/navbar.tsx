"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/#problem", label: "Problem" },
  { href: "/#solution", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/business", label: "For Business" },
  { href: "/worker", label: "For Workers" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/business" className="hidden sm:block">
            <Button size="sm">Find Workers</Button>
          </Link>
          <Link href="/worker" className="hidden sm:block">
            <Button size="sm" variant="outline">
              Start Working
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t bg-background/95 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-2 p-4">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="py-2 text-sm" onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
              ))}
              <div className="flex gap-2 pt-2">
                <Link href="/business" className="flex-1" onClick={() => setOpen(false)}>
                  <Button className="w-full" size="sm">
                    Find Workers
                  </Button>
                </Link>
                <Link href="/worker" className="flex-1" onClick={() => setOpen(false)}>
                  <Button className="w-full" variant="outline" size="sm">
                    Start Working
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
