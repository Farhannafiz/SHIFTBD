import Link from "next/link";
import { Logo } from "./logo";
import { Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Bangladesh&apos;s real-time workforce marketplace. Instant staffing for restaurants, cafes, and local businesses.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-foreground"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-foreground"><Instagram className="h-5 w-5" /></a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground">About</Link></li>
              <li><Link href="#" className="hover:text-foreground">Careers</Link></li>
              <li><Link href="#" className="hover:text-foreground">Press</Link></li>
              <li><Link href="/admin" className="hover:text-foreground">Admin Demo</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/business" className="hover:text-foreground">Business Dashboard</Link></li>
              <li><Link href="/worker" className="hover:text-foreground">Worker App</Link></li>
              <li><Link href="#" className="hover:text-foreground">Verification</Link></li>
              <li><Link href="#" className="hover:text-foreground">Escrow Payments</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>hello@shiftbd.com</li>
              <li>Dhanmondi, Dhaka 1205</li>
              <li>+880 1XXX-XXXXXX</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2026 ShiftBD. All rights reserved.</p>
          <p>Bangladesh&apos;s future workforce infrastructure.</p>
        </div>
      </div>
    </footer>
  );
}
