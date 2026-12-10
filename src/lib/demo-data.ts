export const dashboardStats = [
  { label: "Total students", value: "1,248", change: "+12.8%", note: "vs. last month", tone: "plum" },
  { label: "Fees collected", value: "₹4.82L", change: "+8.2%", note: "this month", tone: "green" },
  { label: "Today’s attendance", value: "92.4%", change: "+2.4%", note: "vs. last week", tone: "teal" },
  { label: "Pending dues", value: "₹68,500", change: "34 students", note: "need a reminder", tone: "amber" },
] as const;

export const recentPayments = [
  { name: "Aarav Sharma", batch: "JEE · Class 12", amount: 8500, date: "Today, 10:42 AM", status: "Paid" },
  { name: "Ananya Patil", batch: "NEET · Class 11", amount: 7200, date: "Today, 09:18 AM", status: "Paid" },
  { name: "Vivaan Deshmukh", batch: "Foundation · Class 9", amount: 6000, date: "Yesterday", status: "Pending" },
  { name: "Isha Kulkarni", batch: "JEE · Class 12", amount: 8500, date: "Yesterday", status: "Paid" },
] as const;

export const upcomingEvents = [
  { day: "12", month: "DEC", title: "Physics weekly test", detail: "JEE · Class 12", time: "10:00 AM" },
  { day: "14", month: "DEC", title: "Parent-teacher meeting", detail: "All batches", time: "11:30 AM" },
  { day: "16", month: "DEC", title: "Chemistry mock exam", detail: "NEET · Class 11", time: "09:00 AM" },
] as const;
