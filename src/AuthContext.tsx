import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Plan } from "./data";

export interface User {
  name: string;
  email: string;
  plan: Plan;
  balance: number;
  earnedToday: number;
  tasksToday: number;
  totalEarned: number;
  completedTaskIds: string[];
  joinedAt: string;
}

interface AuthCtx {
  user: User | null;
  signIn: (email: string, name?: string) => void;
  signUp: (name: string, email: string) => void;
  signOut: () => void;
  upgrade: (plan: Plan) => void;
  addBalance: (amount: number) => void;
  recordTask: (taskId: string, reward: number) => void;
  withdraw: (amount: number) => void;
}

const Ctx = createContext<AuthCtx | null>(null);
const STORAGE_KEY = "elevo:user";

const DEMO_USER: User = {
  name: "Demo User",
  email: "demo@elevo.app",
  plan: "FREE",
  balance: 3.2,
  earnedToday: 0.5,
  tasksToday: 1,
  totalEarned: 12.4,
  completedTaskIds: ["t1", "t2"],
  joinedAt: new Date().toISOString(),
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        setUser(null);
      }
    }
  }, []);

  const persist = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  };

  const signIn = (email: string, name?: string) => {
    persist({ ...DEMO_USER, email, name: name || email.split("@")[0] });
  };

  const signUp = (name: string, email: string) => {
    persist({ ...DEMO_USER, name, email });
  };

  const signOut = () => persist(null);

  const upgrade = (plan: Plan) => {
    if (!user) return;
    persist({ ...user, plan });
  };

  const addBalance = (amount: number) => {
    if (!user) return;
    persist({ ...user, balance: +(user.balance + amount).toFixed(2) });
  };

  const recordTask = (taskId: string, reward: number) => {
    if (!user) return;
    persist({
      ...user,
      balance: +(user.balance + reward).toFixed(2),
      earnedToday: +(user.earnedToday + reward).toFixed(2),
      tasksToday: user.tasksToday + 1,
      totalEarned: +(user.totalEarned + reward).toFixed(2),
      completedTaskIds: [...user.completedTaskIds, taskId],
    });
  };

  const withdraw = (amount: number) => {
    if (!user) return;
    persist({ ...user, balance: +(user.balance - amount).toFixed(2) });
  };

  return (
    <Ctx.Provider value={{ user, signIn, signUp, signOut, upgrade, addBalance, recordTask, withdraw }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used inside AuthProvider");
  return c;
}
