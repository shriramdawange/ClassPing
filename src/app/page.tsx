import Link from "next/link";
import type { ReactNode } from "react";
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, BookOpen,
  CalendarDays, Check, ChevronDown, CircleHelp, Clock3, CreditCard,
  GraduationCap, LayoutDashboard, MessageCircle, MoreHorizontal, Plus,
  Search, Settings2, ShieldCheck, Sparkles, Users, Wallet, ClipboardList,
  FileText, UserPlus,
} from "lucide-react";
import { dashboardStats, recentPayments, feeDues, upcomingEvents } from "@/lib/demo-data";
import { formatCurrency } from "@/lib/utils";

const workspaceItems = [
  { name: "Overview", icon: LayoutDashboard, href: "/" },
  { name: "Students", icon: Users, href: "/students" },
  { name: "Attendance", icon: Check, href: "/attendance" },
  { name: "Academics & tests", icon: BookOpen, href: "/academics" },
  { name: "Batches & timetable", icon: CalendarDays, href: "/batches" },
  { name: "Teachers", icon: GraduationCap, href: "/teachers" },
  { name: "Fees & payments", icon: Wallet, href: "/fees" },
  { name: "WhatsApp centre", icon: MessageCircle, href: "/communications" },
];
const manageItems = [
  { name: "Reports", icon: Activity, href: "/reports" },
  { name: "Institution settings", icon: Settings2, href: "/settings" },
  { name: "Team & permissions", icon: ShieldCheck, href: "/team" },
];
const weeklyCollection = [
  { day: "Wed", amount: "₹24k", height: 48 },
  { day: "Thu", amount: "₹38k", height: 75 },
  { day: "Fri", amount: "₹34k", height: 68 },
  { day: "Sat", amount: "₹56k", height: 112 },
  { day: "Sun", amount: "₹49k", height: 98 },
  { day: "Mon", amount: "₹71k", height: 142 },
  { day: "Today", amount: "₹63k", height: 126 },
];
const attendance = [
  { label: "Present", count: "395", className: "present" },
  { label: "Absent", count: "33", className: "absent" },
  { label: "Not marked", count: "12", className: "unmarked" },
];
const quickActions = [
  { label: "Add student", icon: UserPlus, href: "/students/new" },
  { label: "Mark attendance", icon: Check, href: "/attendance" },
  { label: "Collect fee", icon: CreditCard, href: "/fees/new" },
  { label: "Create test", icon: FileText, href: "/academics/new" },
];

function PanelTitle({ children, href, action = "View all" }: { children: ReactNode; href: string; action?: string }) {
  return <div className="panel-title"><div><h2>{children}</h2></div><Link href={href} className="text-link">{action}<ArrowRight size={13}/></Link></div>;
}

export default function DashboardPage() {
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <Link href="/" className="brand" aria-label="ClassPing home">
          <span className="brand-mark">c.</span><span className="brand-name">classping<span>.</span></span>
        </Link>
        <button className="academy-switcher">
          <span className="academy-monogram">S</span>
          <span className="academy-copy"><strong>Sunrise Academy</strong><small>Owner workspace</small></span>
          <ChevronDown size={15}/>
        </button>
        <nav className="side-nav" aria-label="Main navigation">
          <p className="nav-heading">WORKSPACE</p>
          {workspaceItems.map(({ name, icon: Icon, href }) => (
            <Link key={name} href={href} className={`nav-item ${name === "Overview" ? "active" : ""}`}>
              <Icon size={17}/><span>{name}</span>{name === "WhatsApp centre" && <i className="nav-indicator"/>}
            </Link>
          ))}
          <div className="nav-divider"/>
          <p className="nav-heading manage-heading">MANAGE</p>
          {manageItems.map(({ name, icon: Icon, href }) => (
            <Link key={name} href={href} className="nav-item"><Icon size={17}/><span>{name}</span></Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <strong>Need a hand?</strong>
            <span>Chat with our support team</span>
            <Link href="/help">Help centre <ArrowRight size={12}/></Link>
          </div>
          <div className="profile">
            <span className="profile-avatar">SD</span>
            <span className="profile-copy"><strong>Shree Dawange</strong><small>Owner</small></span>
            <MoreHorizontal size={17}/>
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Sunrise Academy <span>/</span> <strong>Overview</strong></div>
          <div className="top-actions">
            <label className="search-box"><Search size={15}/><input placeholder="Search students, batches..." aria-label="Search students and batches"/></label>
            <button className="icon-button" aria-label="Notifications"><Bell size={17}/><i/></button>
            <span className="top-avatar">SD</span>
            <Link className="button button-primary top-add" href="/students/new"><Plus size={15}/> Student</Link>
          </div>
        </header>

        <div className="content-wrap">
          <div className="welcome-row">
            <div>
              <h1>Good morning, Shree</h1>
              <p>Thursday, 10 December 2026 <span>·</span> Here’s your academy today.</p>
            </div>
            <span className="today-chip"><span/> TODAY</span>
          </div>

          <section className="stats-grid" aria-label="Academy overview metrics">
            {dashboardStats.map((stat, index) => {
              const icons = [Users, Check, Wallet, Clock3];
              const Icon = icons[index];
              return (
                <article className="stat-card" key={stat.label}>
                  <div className="stat-top"><span>{stat.label}</span><span className={`stat-icon ${stat.tone}`}><Icon size={17}/></span></div>
                  <strong className="stat-value">{stat.value}</strong>
                  <div className={`stat-foot ${index === 3 ? "warning-foot" : ""}`}>
                    {index === 3 ? <ArrowDownRight size={13}/> : <ArrowUpRight size={13}/>}
                    <span>{stat.change}</span><small>{stat.note}</small>
                  </div>
                </article>
              );
            })}
          </section>

          <section className="dashboard-grid">
            <article className="panel collection-panel">
              <div className="panel-heading">
                <div><h2>Fee collection</h2><p>Payments received over the last 7 days</p></div>
                <span className="growth-chip"><ArrowUpRight size={12}/> +18% vs last week</span>
              </div>
              <div className="chart-total"><strong>₹3,19,200</strong><span>Collected this month</span></div>
              <div className="bar-chart" role="img" aria-label="Fee collection for the last seven days">
                {weeklyCollection.map((item, index) => (
                  <div className="bar-column" key={item.day}>
                    <span className="bar-tooltip">{item.amount}</span>
                    <div className={`bar ${index === weeklyCollection.length - 1 ? "bar-today" : ""}`} style={{ height: item.height }}/>
                    <span className={index === weeklyCollection.length - 1 ? "bar-day today-day" : "bar-day"}>{item.day}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="panel attendance-panel">
              <div className="panel-heading">
                <div><h2>Attendance summary</h2><p>Today across all active batches</p></div>
                <span className="subtle-chip">12 batches</span>
              </div>
              <div className="attendance-body">
                <div className="attendance-ring"><div><strong>92.4%</strong><span>Present</span></div></div>
                <div className="attendance-legend">
                  {attendance.map(item => <div className="attendance-row" key={item.label}><i className={`legend-dot ${item.className}`}/><span>{item.label}</span><strong>{item.count}</strong></div>)}
                </div>
              </div>
              <div className="attendance-note"><ShieldCheck size={14}/> Attendance is looking good today.</div>
            </article>
          </section>

          <section className="lower-grid">
            <article className="panel payments-panel">
              <PanelTitle href="/fees">Recent fee payments</PanelTitle>
              <div className="live-label"><i/> LATEST TRANSACTIONS</div>
              <div className="payment-list">
                {recentPayments.map((payment, index) => (
                  <div className="payment-row" key={payment.name}>
                    <span className={`payment-avatar payment-avatar-${index}`}>{payment.initials}</span>
                    <span className="payment-person"><strong>{payment.name}</strong><small>{payment.batch}</small></span>
                    <span className="payment-method">{payment.method}</span>
                    <strong className="payment-amount">{formatCurrency(payment.amount)}</strong>
                  </div>
                ))}
              </div>
            </article>

            <article className="panel dues-panel">
              <PanelTitle href="/fees" action="Fee details">Fees due this month</PanelTitle>
              <div className="dues-total"><strong>₹76,200</strong><span className="collected-chip">68% collected</span></div>
              <p className="dues-caption">Outstanding across active batches</p>
              <div className="dues-breakdown">
                {feeDues.map(item => <div className="due-item" key={item.label}>
                  <div className="due-meta"><span>{item.label}</span><strong>{item.percent}%</strong></div>
                  <div className="progress-track"><span style={{ width: `${item.percent}%` }}/></div>
                </div>)}
              </div>
            </article>
          </section>

          <section className="bottom-grid">
            <article className="panel quick-panel">
              <div className="panel-heading"><div><h2>Quick actions</h2><p>Common tasks, one click away</p></div></div>
              <div className="quick-actions">
                {quickActions.map(({ label, icon: Icon, href }) => <Link href={href} className="quick-action" key={label}><span><Icon size={18}/></span><strong>{label}</strong><ArrowRight size={13}/></Link>)}
              </div>
            </article>
            <article className="panel coming-panel">
              <PanelTitle href="/calendar" action="Calendar">Coming up</PanelTitle>
              <div className="coming-list">
                {upcomingEvents.map(event => <div className="coming-row" key={event.title}>
                  <span className="event-date"><strong>{event.day}</strong><small>{event.month}</small></span>
                  <span className="event-copy"><strong>{event.title}</strong><small>{event.detail}</small></span>
                  <span className="event-time">{event.time}</span>
                </div>)}
              </div>
            </article>
          </section>

          <footer className="page-footer"><span>ClassPing <i>·</i> Every class, in sync.</span><span>All systems operational <i className="online-dot"/></span></footer>
        </div>
      </section>
    </main>
  );
}
