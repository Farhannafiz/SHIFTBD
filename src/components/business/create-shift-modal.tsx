"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { jobRoles } from "@/lib/mock-data";
import { toast } from "sonner";

export function CreateShiftModal() {
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    toast.success("Emergency shift posted!", {
      description: "3 nearby workers notified. Avg fill time: 14 min.",
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Zap className="h-4 w-4" /> Post Emergency Shift
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-amber-500" /> Post Emergency Shift
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Job Title</Label>
            <Select defaultValue="Waiter">
              <SelectTrigger className="mt-1.5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {jobRoles.map((r) => (
                  <SelectItem key={r} value={r}>{r}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Shift Time</Label>
            <Input className="mt-1.5" defaultValue="Today, 6:00 PM – 11:00 PM" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Pay Amount (৳)</Label>
              <Input className="mt-1.5" type="number" defaultValue={1200} />
            </div>
            <div>
              <Label>Workers Needed</Label>
              <Input className="mt-1.5" type="number" defaultValue={2} min={1} />
            </div>
          </div>
          <div>
            <Label>Urgency Level</Label>
            <Select defaultValue="emergency">
              <SelectTrigger className="mt-1.5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="emergency">Emergency</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Location</Label>
            <Input className="mt-1.5" defaultValue="Dhanmondi, Dhaka" />
          </div>
          <div>
            <Label>Notes</Label>
            <Input className="mt-1.5" placeholder="Weekend rush — need experienced waiters" />
          </div>
          <Button type="submit" className="w-full">Post Shift & Notify Workers</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
