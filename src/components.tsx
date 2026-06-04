import { useEffect, useState, type ReactNode } from "react";
import { useRoute } from "./AppContext";
import { SUMUP, type Plan, type Platform, type Route, PLATFORM_COLORS } from "./data";

export function ELogo({ size = 32 }: { size?: number }) {
  return (
    <div className="nav-logo">
      <div className="nav-logo-mark" style={{ width: size, height: size, fontSize: size * 0.55 }}>
        E
      </div>
      <span>ELEVO</span>
    </div>
  );
}

export function PlatIcon({ platform, size = 16 }: { platform: Platform; size?: number }) {
  const color = PLATFORM_COLORS[platform];
  if (platform === "Instagram") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke={color} strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill={color} />
      </svg>
    );
  }
  if (platform === "TikTok") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
        <path d="M19.5 6.5a4.5 4.5 0 0 1-3.2-1.3 4.5 4.5 0 0 1-1.3-3.2h-3v13.2a2.7 2.7 0 1 1-2-2.6V9.5a5.7 5.7 0 1 0 5 5.6V9.2a7.4 7.4 0 0 0 4.5 1.5v-3a4.5 4.5 0 0 1 0-1.2Z" />
      </svg>
    );
  }
  if (platform === "YouTube") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.7-1.8C18.3 5 12 5 12 5s-6.3 0-7.9.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.7 1.8C5.7 19 12 19 12 19s6.3 0 7.9-.4a2.5 2.5 0 0 0 1.7-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3-5.2 3Z" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="18" height="18" rx="5" fill={color} />
      <text x="12" y="16.5" fontFamily="Sora, sans-serif" fontSize="11" fontWeight="800" fill="#FFD400" textAnchor="middle">E</text>
    </svg>
  );
}

export function Spinner() {
  return <span className="spinner" />;
}

export function Toast({ msg, kind = "ok" }: { msg: string; kind?: "ok" | "err" | "info" }) {
  return <div className={`toast ${kind === "ok" ? "ok" : kind === "err" ? "err" : ""}`}>{msg}</div>;
}

export function Tag({ children, color = "default" }: { children: ReactNode; color?: "default" | "gold" | "blue" | "green" }) {
  const styles: Record<string, React.CSSProperties> = {
    default: { background: "var(--off-2)", color: "var(--ink-2)" },
    gold: { background: "rgba(255,212,0,0.15)", color: "#B59000" },
    blue: { background: "rgba(45,108,223,0.10)", color: "var(--blue)" },
    green: { background: "rgba(16,185,129,0.12)", color: "#047857" },
  };
  return (
    <span style={{ ...styles[color], padding: "4px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", display: "inline-flex", alignItems: "center", gap: 4 }}>
      {children}
    </span>
  );
}

export function CheckIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SparkIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M5 19l4-4M15 9l4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export function CardIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="6" width="20" height="13" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M2 10h20" stroke="currentColor" strokeWidth="2" />
      <path d="M6 15h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export function BankIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function ShieldIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function ArrowRightIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function TasksIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M9 5h11M9 12h11M9 19h11M4 5h.01M4 12h.01M4 19h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export function CashIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M6 9h.01M18 15h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export function PlanIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2l3 7 7 .8-5.3 4.8L18 22l-6-3.7L6 22l1.3-7.4L2 9.8 9 9l3-7Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
export function PartnerIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="2" />
      <circle cx="17" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
      <path d="M3 20c0-3 2.7-5 6-5s6 2 6 5M14 20c0-2 2-3.5 4-3.5s3 1 3 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export function SupportIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 4M12 17h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export function HomeIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-9Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

const NAV_LINKS: { route: Route; label: string }[] = [
  { route: "home", label: "Home" },
  { route: "how", label: "How it works" },
  { route: "plans", label: "Plans" },
  { route: "tasks", label: "Tasks" },
  { route: "partners", label: "Partners" },
  { route: "support", label: "Support" },
];

export function Navbar({ authed, onSignOut }: { authed: boolean; onSignOut: () => void }) {
  const { route, go } = useRoute();
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="nav-logo" onClick={() => go("home")}>
          <div className="nav-logo-mark">E</div>
          <span>ELEVO</span>
        </div>
        <nav className="nav-links">
          {NAV_LINKS.map((l) => (
            <a key={l.route} className={`nav-link ${route === l.route ? "nav-link--active" : ""}`} onClick={() => go(l.route)}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-cta">
          {authed ? (
            <>
              <button className="btn btn-ghost btn-sm" onClick={() => go("dashboard")}>Dashboard</button>
              <button className="btn btn-gold btn-sm" onClick={onSignOut}>Sign out</button>
            </>
          ) : (
            <>
              <button className="btn btn-ghost btn-sm" onClick={() => go("login")}>Sign in</button>
              <button className="btn btn-gold btn-sm" onClick={() => go("signup")}>Get started</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function BottomNav({ authed }: { authed: boolean }) {
  const { route, go } = useRoute();
  const items: { route: Route; label: string; icon: ReactNode; show: boolean }[] = [
    { route: "home", label: "Home", icon: <HomeIcon size={20} />, show: true },
    { route: "tasks", label: "Tasks", icon: <TasksIcon size={20} />, show: true },
    { route: "plans", label: "Plans", icon: <PlanIcon size={20} />, show: true },
    { route: "withdraw", label: "Withdraw", icon: <CashIcon size={20} />, show: authed },
    { route: "dashboard", label: "Me", icon: <PartnerIcon size={20} />, show: authed },
  ];
  return (
    <nav className="bnav">
      {items.filter((i) => i.show).map((i) => (
        <a
          key={i.route}
          className={`bnav-item ${route === i.route ? "bnav-item--active" : ""}`}
          onClick={() => go(i.route)}
        >
          {i.icon}
          <span>{i.label}</span>
          {route === i.route && <span className="bnav-dot" />}
        </a>
      ))}
    </nav>
  );
}

export function goCheckout(plan: Plan) {
  const url = SUMUP[plan];
  if (!url) return;
  window.open(url, "_blank", "noopener,noreferrer");
}
