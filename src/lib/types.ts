export type ShiftStatus =
  | "open"
  | "filling"
  | "accepted"
  | "traveling"
  | "checked_in"
  | "working"
  | "completed"
  | "payment_released";

export type UrgencyLevel = "normal" | "urgent" | "emergency";

export interface Worker {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reliabilityScore: number;
  completedShifts: number;
  distance: string;
  verifiedStudent: boolean;
  expectedArrival?: string;
  attendanceRate: number;
  repeatHireRate: number;
  location: string;
}

export interface Shift {
  id: string;
  title: string;
  restaurant: string;
  restaurantId: string;
  location: string;
  time: string;
  duration: string;
  pay: number;
  workersNeeded: number;
  workersFilled: number;
  urgency: UrgencyLevel;
  status: ShiftStatus;
  notes?: string;
  applicants: Worker[];
  tags: string[];
  distance?: string;
}

export interface ActivityItem {
  id: string;
  message: string;
  time: string;
  type: "apply" | "accept" | "checkin" | "complete" | "payment" | "system";
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "success" | "info" | "warning";
}

export interface Payment {
  id: string;
  worker: string;
  amount: number;
  fee: number;
  status: "completed" | "pending" | "escrow";
  date: string;
}

export interface Dispute {
  id: string;
  type: string;
  parties: string;
  status: "open" | "resolved" | "investigating";
  date: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface WalletTransaction {
  id: string;
  type: "earning" | "withdrawal" | "tip";
  amount: number;
  method?: string;
  date: string;
  status: "completed" | "pending";
}

export interface ShiftHistory {
  id: string;
  restaurant: string;
  role: string;
  date: string;
  earnings: number;
  tip: number;
  rating: number;
}
