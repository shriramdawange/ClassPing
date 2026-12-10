export const dashboardStats = [
  { label: "Total students", value: "428", change: "18 new", note: "this month", tone: "plum" },
  { label: "Present today", value: "92.4%", change: "395 of 428", note: "students present", tone: "green" },
  { label: "Fees collected", value: "₹48,200", change: "12 receipts", note: "today", tone: "teal" },
  { label: "Fees outstanding", value: "₹76,200", change: "24 students", note: "to follow up", tone: "amber" },
] as const;

export const recentPayments = [
  { name: "Aarav Sharma", initials: "AS", batch: "JEE Physics · Batch A", amount: 4500, method: "UPI" },
  { name: "Siya Patil", initials: "SP", batch: "NEET Biology · Batch B", amount: 3800, method: "Cash" },
  { name: "Kabir Joshi", initials: "KJ", batch: "Class 10 Maths", amount: 2500, method: "Card" },
  { name: "Anaya Deshmukh", initials: "AD", batch: "JEE Chemistry · Batch C", amount: 4500, method: "UPI" },
] as const;

export const feeDues = [
  { label: "JEE 2027", percent: 84 },
  { label: "NEET 2027", percent: 72 },
  { label: "Class 10", percent: 63 },
  { label: "Foundation", percent: 55 },
] as const;

export const upcomingEvents = [
  { day: "12", month: "DEC", title: "Physics weekly test", detail: "JEE · Batch A", time: "10:00 AM" },
  { day: "14", month: "DEC", title: "Parent-teacher meeting", detail: "All batches", time: "11:30 AM" },
  { day: "16", month: "DEC", title: "Chemistry mock exam", detail: "NEET · Batch B", time: "09:00 AM" },
] as const;
