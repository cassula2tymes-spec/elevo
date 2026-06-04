export type Plan = "FREE" | "PRO" | "MAX";

export type Route =
  | "home"
  | "how"
  | "signup"
  | "login"
  | "dashboard"
  | "tasks"
  | "plans"
  | "withdraw"
  | "withdraw-success"
  | "partners"
  | "partner-apply"
  | "support"
  | "admin"
  | "terms"
  | "privacy";

export type Platform = "Instagram" | "TikTok" | "YouTube" | "ELEVO";

export interface Task {
  id: string;
  platform: Platform;
  title: string;
  description: string;
  reward: number;
  estMinutes: number;
  externalUrl?: string;
  proof: string;
}

export interface PlanDef {
  id: Plan;
  name: string;
  price: number;
  priceLabel: string;
  period: string;
  dailyTasks: number;
  rewardMin: number;
  rewardMax: number;
  withdrawalMin: number;
  cardRequired: boolean;
  highlight?: boolean;
  badge?: string;
  perks: string[];
  missing: string[];
}

export const TASKS_DATA: Task[] = [
  {
    id: "t1",
    platform: "Instagram",
    title: "Follow @elevo_oficial on Instagram",
    description: "Open the profile, hit follow, and submit a screenshot of your following list.",
    reward: 0.1,
    estMinutes: 1,
    externalUrl: "https://instagram.com/elevo_oficial",
    proof: "Screenshot of your Following list showing @elevo_oficial",
  },
  {
    id: "t2",
    platform: "Instagram",
    title: "Like the launch post",
    description: "Find the launch post on the official Instagram page, leave a like, and submit the URL.",
    reward: 0.15,
    estMinutes: 1,
    externalUrl: "https://instagram.com/p/LAUNCH",
    proof: "URL of the liked post or screenshot",
  },
  {
    id: "t3",
    platform: "Instagram",
    title: "Comment on the official post",
    description: "Drop a genuine comment (5+ words) on the official ELEVO launch post.",
    reward: 0.25,
    estMinutes: 2,
    externalUrl: "https://instagram.com/p/LAUNCH",
    proof: "URL of your comment",
  },
  {
    id: "t4",
    platform: "TikTok",
    title: "Watch the full TikTok video",
    description: "Watch the official ELEVO video on TikTok all the way to the end.",
    reward: 0.2,
    estMinutes: 2,
    externalUrl: "https://tiktok.com/@elevoapp",
    proof: "Screenshot of watch progress at 100%",
  },
  {
    id: "t5",
    platform: "TikTok",
    title: "Follow @elevoapp on TikTok",
    description: "Follow the official ELEVO TikTok account.",
    reward: 0.1,
    estMinutes: 1,
    externalUrl: "https://tiktok.com/@elevoapp",
    proof: "Screenshot of your Following list",
  },
  {
    id: "t6",
    platform: "ELEVO",
    title: "Share the official ELEVO video",
    description: "Share the official ELEVO video on your Instagram or TikTok story.",
    reward: 1.5,
    estMinutes: 3,
    proof: "Screenshot of the published story",
  },
  {
    id: "t7",
    platform: "YouTube",
    title: "Watch the YouTube video",
    description: "Watch the official ELEVO YouTube video all the way to the end.",
    reward: 0.3,
    estMinutes: 4,
    externalUrl: "https://youtube.com/@elevo",
    proof: "Screenshot of watch progress at 100%",
  },
  {
    id: "t8",
    platform: "YouTube",
    title: "Subscribe to the ELEVO channel",
    description: "Subscribe to the official ELEVO YouTube channel and turn on notifications.",
    reward: 0.2,
    estMinutes: 1,
    externalUrl: "https://youtube.com/@elevo",
    proof: "Screenshot of your Subscriptions list",
  },
  {
    id: "t9",
    platform: "Instagram",
    title: "Like the latest post",
    description: "Like the most recent post on the official ELEVO Instagram page.",
    reward: 0.1,
    estMinutes: 1,
    externalUrl: "https://instagram.com/elevo_oficial",
    proof: "Screenshot of your Activity feed",
  },
  {
    id: "t10",
    platform: "ELEVO",
    title: "Share our story",
    description: "Share ELEVO's official launch story on your social profile.",
    reward: 2,
    estMinutes: 3,
    proof: "URL of the published story or post",
  },
  {
    id: "t11",
    platform: "Instagram",
    title: "Tag 3 friends in the post",
    description: "Comment on the official post tagging 3 friends who would be interested in ELEVO.",
    reward: 0.5,
    estMinutes: 2,
    externalUrl: "https://instagram.com/p/LAUNCH",
    proof: "URL of your comment",
  },
  {
    id: "t12",
    platform: "Instagram",
    title: "Watch all stories",
    description: "Watch every active story on the official ELEVO Instagram profile.",
    reward: 0.2,
    estMinutes: 2,
    externalUrl: "https://instagram.com/elevo_oficial",
    proof: "Screenshot of the final story",
  },
  {
    id: "t13",
    platform: "TikTok",
    title: "Leave a comment on TikTok",
    description: "Drop a genuine comment (8+ words) on the official ELEVO TikTok video.",
    reward: 0.4,
    estMinutes: 2,
    externalUrl: "https://tiktok.com/@elevoapp",
    proof: "URL of your comment",
  },
];

export const PLANS_DATA: PlanDef[] = [
  {
    id: "FREE",
    name: "FREE",
    price: 0,
    priceLabel: "€0",
    period: "/lifetime",
    dailyTasks: 1,
    rewardMin: 0.1,
    rewardMax: 0.5,
    withdrawalMin: 10,
    cardRequired: false,
    perks: [
      "1 task per day",
      "Rewards €0.10 – €0.50",
      "Withdrawal minimum €10",
      "No card required",
    ],
    missing: ["Priority support", "Partner program"],
  },
  {
    id: "PRO",
    name: "PRO",
    price: 9.99,
    priceLabel: "€9.99",
    period: "/lifetime",
    dailyTasks: 10,
    rewardMin: 1,
    rewardMax: 10,
    withdrawalMin: 0,
    cardRequired: true,
    highlight: true,
    badge: "Most popular",
    perks: [
      "10 tasks per day",
      "Rewards €1.00 – €10.00",
      "No minimum withdrawal",
      "Instant access",
      "Everything in FREE",
      "Priority support",
    ],
    missing: ["Partner program"],
  },
  {
    id: "MAX",
    name: "MAX",
    price: 14.99,
    priceLabel: "€14.99",
    period: "/lifetime",
    dailyTasks: 20,
    rewardMin: 10,
    rewardMax: 20,
    withdrawalMin: 0,
    cardRequired: true,
    perks: [
      "20 tasks per day",
      "Rewards €10.00 – €20.00",
      "No minimum withdrawal",
      "Instant access",
      "Everything in PRO",
      "Partner program",
    ],
    missing: [],
  },
];

export const SUMUP: Record<Plan, string | null> = {
  FREE: null,
  PRO: "https://pay.sumup.com/b2c/XDI6FUM3MG",
  MAX: "https://pay.sumup.com/b2c/XEPRRQ1N7M",
};

export const HOME_HOW = [
  {
    n: 1,
    title: "Create your account",
    desc: "Free sign-up in under 30 seconds. All you need is your email.",
  },
  {
    n: 2,
    title: "Choose your plan",
    desc: "Free plan available without a card. PRO and MAX with one-time payment via SumUp.",
  },
  {
    n: 3,
    title: "Complete tasks",
    desc: "Instagram, TikTok, YouTube and more. Clear rewards before you start.",
  },
  {
    n: 4,
    title: "Get paid by IBAN",
    desc: "Withdrawals to any PT/BR IBAN in under 24 business hours.",
  },
];

export const WHY_ELEVO = [
  {
    title: "Transparent rewards",
    desc: "Know exactly what you'll earn before each task. No surprises, no hidden fees.",
    icon: "spark",
  },
  {
    title: "No card required",
    desc: "The Free plan doesn't ask for a card. You only pay when you're ready to earn more.",
    icon: "card",
  },
  {
    title: "Direct IBAN",
    desc: "Withdrawals to any PT or BR bank account. No PayPal, no middlemen.",
    icon: "bank",
  },
  {
    title: "SumUp payments",
    desc: "Secure payments via SumUp. No card data stored. PSD2 compliant.",
    icon: "shield",
  },
];

export const FAQ_ITEMS = [
  {
    q: "How much can I earn per day?",
    a: "It depends on your plan. FREE up to €0.50/day, PRO up to €10/day, MAX up to €20/day.",
  },
  {
    q: "Are payments secure?",
    a: "Yes. We use SumUp (PSD2 processor) and never store card data.",
  },
  {
    q: "Can I cancel the plan?",
    a: "Yes, anytime. Payment is one-time (no monthly fees).",
  },
  {
    q: "How long does withdrawal take?",
    a: "1-3 business days depending on the bank. You see the estimated date before confirming.",
  },
];

export const PARTNER_BENEFITS = [
  "Commissions per approved post",
  "Dedicated dashboard",
  "Official content to share",
  "Monthly payments via IBAN",
];

export const PARTNER_REQUIREMENTS = [
  "Minimum 5,000 followers",
  "Original content",
  "Mostly PT/BR audience",
  "Publish at least 2 posts per month",
];

export const PARTNER_COMMISSIONS = [
  { plan: "Free", amount: "€1.00" },
  { plan: "PRO", amount: "€3.00" },
  { plan: "MAX", amount: "€5.00" },
];

export const FOOTER_LINKS = {
  Product: ["How it works", "Plans", "Partners", "Support"],
  Company: ["About", "Blog", "Careers", "Contact"],
  Legal: ["Terms", "Privacy", "Cookies", "PSD2"],
};

export const TRUST_STATS = [
  { v: "50k+", l: "users" },
  { v: "€250k", l: "paid out" },
  { v: "4.8/5", l: "rating" },
];

export const PLATFORMS: Platform[] = ["Instagram", "TikTok", "YouTube", "ELEVO"];

export const PLATFORM_COLORS: Record<Platform, string> = {
  Instagram: "#E1306C",
  TikTok: "#000000",
  YouTube: "#FF0033",
  ELEVO: "#0B1A2B",
};

export function fmtEUR(n: number): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(n);
}
