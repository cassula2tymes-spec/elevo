import { createContext, useContext, useState, type ReactNode } from "react";
import type { Route } from "./data";

interface RouteCtx {
  route: Route;
  go: (r: Route) => void;
}

const Ctx = createContext<RouteCtx | null>(null);

export function RouteProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>("home");
  const go = (r: Route) => {
    setRoute(r);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return <Ctx.Provider value={{ route, go }}>{children}</Ctx.Provider>;
}

export function useRoute() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useRoute must be used inside RouteProvider");
  return c;
}

interface ToastCtx {
  msg: string;
  kind: "ok" | "err" | "info";
  show: (m: string, k?: "ok" | "err" | "info") => void;
}

const Txt = createContext<ToastCtx | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState("");
  const [kind, setKind] = useState<"ok" | "err" | "info">("ok");
  const show = (m: string, k: "ok" | "err" | "info" = "ok") => {
    setMsg(m);
    setKind(k);
    window.setTimeout(() => setMsg(""), 2800);
  };
  return (
    <Txt.Provider value={{ msg, kind, show }}>
      {children}
      {msg && (
        <div className={`toast ${kind === "ok" ? "ok" : kind === "err" ? "err" : ""}`}>{msg}</div>
      )}
    </Txt.Provider>
  );
}

export function useToast() {
  const c = useContext(Txt);
  if (!c) throw new Error("useToast must be used inside ToastProvider");
  return c;
}
