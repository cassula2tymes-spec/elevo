import "./styles.css";
import { AuthProvider, useAuth } from "./AuthContext";
import { RouteProvider, useRoute } from "./AppContext";
import { Navbar, BottomNav } from "./components";
import {
  AdminPage,
  AuthPage,
  DashboardPage,
  HomePage,
  HowPage,
  PartnerApplyPage,
  PartnersPage,
  PlansPage,
  StaticPage,
  SupportPage,
  TasksPage,
  WithdrawPage,
  WithdrawSuccessPage,
} from "./pages";

function Shell() {
  const { route, go } = useRoute();
  const { user, signOut } = useAuth();
  const isAuthRoute = route === "login" || route === "signup";

  return (
    <>
      {!isAuthRoute && <Navbar authed={!!user} onSignOut={signOut} />}
      {route === "home" && <HomePage />}
      {route === "how" && <HowPage />}
      {route === "login" && <AuthPage mode="login" />}
      {route === "signup" && <AuthPage mode="signup" />}
      {route === "dashboard" && <DashboardPage />}
      {route === "tasks" && <TasksPage />}
      {route === "plans" && <PlansPage />}
      {route === "withdraw" && <WithdrawPage />}
      {route === "withdraw-success" && <WithdrawSuccessPage />}
      {route === "partners" && <PartnersPage />}
      {route === "partner-apply" && <PartnerApplyPage />}
      {route === "support" && <SupportPage />}
      {route === "admin" && <AdminPage />}
      {route === "terms" && <StaticPage kind="terms" />}
      {route === "privacy" && <StaticPage kind="privacy" />}
      {route === "admin" && !user && (
        <div style={{ position: "fixed", bottom: 12, right: 12, zIndex: 100 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => go("login")}>Admin login</button>
        </div>
      )}
      {!isAuthRoute && <BottomNav authed={!!user} />}
    </>
  );
}

export default function App() {
  return (
    <RouteProvider>
      <AuthProvider>
        <Shell />
      </AuthProvider>
    </RouteProvider>
  );
}
