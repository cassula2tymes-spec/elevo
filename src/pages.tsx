import { useState, type FormEvent } from "react";
import {
  FAQ_ITEMS,
  FOOTER_LINKS,
  HOME_HOW,
  PARTNER_BENEFITS,
  PARTNER_COMMISSIONS,
  PARTNER_REQUIREMENTS,
  PLANS_DATA,
  TASKS_DATA,
  TRUST_STATS,
  WHY_ELEVO,
  fmtEUR,
  type Platform,
  type Plan,
} from "./data";
import { useRoute } from "./AppContext";
import { useAuth } from "./AuthContext";
import {
  ArrowRightIcon,
  BankIcon,
  CardIcon,
  CheckIcon,
  ELogo,
  PartnerIcon,
  PlatIcon,
  ShieldIcon,
  SparkIcon,
  Tag,
  goCheckout,
} from "./components";

export function HomePage() {
  const { go } = useRoute();
  return (
    <main>
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="fade-in">
              <div className="hero-eyebrow">
                <span className="hero-eyebrow-dot" />
                Live in Portugal & Brazil
              </div>
              <h1>
                Tasks. Rewards. <br />
                <span className="grad">All in your hand.</span>
              </h1>
              <p className="lead">
                The first micro-task platform with real rewards, IBAN withdrawals, and no card required to get started.
              </p>
              <div className="hero-cta">
                <button className="btn btn-gold btn-lg" onClick={() => go("signup")}>
                  Get started <ArrowRightIcon />
                </button>
                <button className="btn btn-ghost btn-lg" onClick={() => go("how")}>
                  How it works
                </button>
              </div>
              <div className="trust-strip">
                {TRUST_STATS.map((s) => (
                  <div key={s.l} className="trust-stat">
                    <div className="trust-stat-v">{s.v}</div>
                    <div className="trust-stat-l">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="scale-in" style={{ animationDelay: "0.1s" }}>
              <div className="hero-card">
                <div className="hero-card-row">
                  <div className="hero-card-name">ELEVO Wallet</div>
                  <div className="hero-card-plan">PRO</div>
                </div>
                <div className="hero-card-balance">€24.50</div>
                <div className="hero-card-sub">Available balance</div>
                <div className="hero-card-list">
                  {[
                    { p: "Instagram" as Platform, t: "Like launch post", r: "+€0.15" },
                    { p: "TikTok" as Platform, t: "Watch full video", r: "+€0.20" },
                    { p: "ELEVO" as Platform, t: "Share official", r: "+€1.50" },
                  ].map((it) => (
                    <div key={it.t} className="hero-card-item">
                      <div className="hero-card-item-icon">
                        <PlatIcon platform={it.p} size={18} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div className="hero-card-item-title">{it.t}</div>
                        <div className="hero-card-item-meta">{it.p} · ~1 min</div>
                      </div>
                      <div className="hero-card-item-rew">{it.r}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-eyebrow">4 simple steps</div>
            <h2 className="section-title">How it works</h2>
            <p className="section-sub">A transparent process, from sign-up to withdrawal.</p>
          </div>
          <div className="how-grid">
            {HOME_HOW.map((s) => (
              <div key={s.n} className="how-card">
                <div className="how-n">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="container">
          <div className="section-head">
            <div className="section-eyebrow">Why ELEVO</div>
            <h2 className="section-title">Built for those who want income without the noise.</h2>
          </div>
          <div className="why-grid">
            {WHY_ELEVO.map((w) => (
              <div key={w.title} className="why-card">
                <div className="why-icon">
                  {w.icon === "spark" && <SparkIcon />}
                  {w.icon === "card" && <CardIcon />}
                  {w.icon === "bank" && <BankIcon />}
                  {w.icon === "shield" && <ShieldIcon />}
                </div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Ready to start?</h2>
            <p>Join 50k+ people already earning with ELEVO. No card required for the Free plan.</p>
            <div className="btn-row">
              <button className="btn btn-gold btn-lg" onClick={() => go("signup")}>
                Create free account
              </button>
              <button className="btn btn-ghost btn-lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.30)" }} onClick={() => go("login")}>
                Already have an account? Sign in
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export function HowPage() {
  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-eyebrow">The 4 steps</div>
            <h1 className="section-title">How it works</h1>
            <p className="section-sub">Everything you need to know, from sign-up to first withdrawal.</p>
          </div>

          <div className="card card-pad-lg mb-24">
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div className="how-n">1</div>
              <h2 style={{ fontSize: 22 }}>Create your account in 30 seconds</h2>
            </div>
            <div className="why-grid">
              <div>
                <h3 style={{ fontSize: 16, marginBottom: 8 }}>You'll need</h3>
                <ul style={{ paddingLeft: 18, color: "var(--ink-2)", lineHeight: 1.8 }}>
                  <li>Valid email</li>
                  <li>Password (minimum 8 characters)</li>
                  <li>Confirm you're 18 or older</li>
                </ul>
              </div>
              <div>
                <h3 style={{ fontSize: 16, marginBottom: 8 }}>How it works</h3>
                <ul style={{ paddingLeft: 18, color: "var(--ink-2)", lineHeight: 1.8 }}>
                  <li>Sign-up is completely free</li>
                  <li>No card required for the Free plan</li>
                  <li>You'll receive a confirmation email (check spam)</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="card card-pad-lg mb-24">
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div className="how-n">2</div>
              <h2 style={{ fontSize: 22 }}>Choose the right plan for you</h2>
            </div>
            <div className="why-grid">
              <div>
                <h3 style={{ fontSize: 16, marginBottom: 8 }}>The 3 plans</h3>
                <ul style={{ paddingLeft: 18, color: "var(--ink-2)", lineHeight: 1.8 }}>
                  <li>Free plan: 1 task per day, rewards €0.10 to €0.50</li>
                  <li>PRO plan: 10 tasks per day, rewards €1 to €10</li>
                  <li>MAX plan: 20 tasks per day, rewards €10 to €20</li>
                </ul>
              </div>
              <div>
                <h3 style={{ fontSize: 16, marginBottom: 8 }}>How to choose</h3>
                <ul style={{ paddingLeft: 18, color: "var(--ink-2)", lineHeight: 1.8 }}>
                  <li>Free: try it with no commitment</li>
                  <li>PRO: 1 hour per day, consistent income</li>
                  <li>MAX: dedicated, maximum income</li>
                  <li>Upgrade any time</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="card card-pad-lg mb-24">
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div className="how-n">3</div>
              <h2 style={{ fontSize: 22 }}>Complete tasks and earn</h2>
            </div>
            <div className="why-grid">
              <div>
                <h3 style={{ fontSize: 16, marginBottom: 8 }}>Available task types</h3>
                <ul style={{ paddingLeft: 18, color: "var(--ink-2)", lineHeight: 1.8 }}>
                  <li>Follow accounts on Instagram and TikTok</li>
                  <li>Like and comment on posts</li>
                  <li>Share official ELEVO content</li>
                  <li>Watch YouTube videos</li>
                </ul>
              </div>
              <div>
                <h3 style={{ fontSize: 16, marginBottom: 8 }}>How it works</h3>
                <ul style={{ paddingLeft: 18, color: "var(--ink-2)", lineHeight: 1.8 }}>
                  <li>See the task, value and requirements</li>
                  <li>Click "Start"</li>
                  <li>Complete the action on the social network</li>
                  <li>Submit proof (screenshot or link)</li>
                  <li>Approval within 24h</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="card card-pad-lg mb-32">
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div className="how-n">4</div>
              <h2 style={{ fontSize: 22 }}>Get paid by IBAN</h2>
            </div>
            <div className="why-grid">
              <div>
                <h3 style={{ fontSize: 16, marginBottom: 8 }}>Minimum withdrawal</h3>
                <ul style={{ paddingLeft: 18, color: "var(--ink-2)", lineHeight: 1.8 }}>
                  <li>FREE: €10 (balance accumulates)</li>
                  <li>PRO/MAX: no minimum, immediate withdrawal</li>
                </ul>
              </div>
              <div>
                <h3 style={{ fontSize: 16, marginBottom: 8 }}>Timeline</h3>
                <ul style={{ paddingLeft: 18, color: "var(--ink-2)", lineHeight: 1.8 }}>
                  <li>1-2 business days for PT IBANs</li>
                  <li>2-3 business days for BR IBANs</li>
                  <li>No hidden fees. You see the processing fee before confirming.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="section-head">
            <h2 className="section-title">Frequently asked questions</h2>
          </div>
          <div className="faq-list">
            {FAQ_ITEMS.map((f) => (
              <div key={f.q} className="faq-item">
                <div className="faq-q">{f.q}</div>
                <div className="faq-a">{f.a}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-32">
            <p className="text-muted">Still have questions? Contact support.</p>
            <SupportBtn />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

function SupportBtn() {
  const { go } = useRoute();
  return (
    <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={() => go("support")}>
      Open support
    </button>
  );
}

export function AuthPage({ mode }: { mode: "signup" | "login" }) {
  const { go } = useRoute();
  const { signIn, signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const isSignup = mode === "signup";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    if (isSignup && (!name || password !== confirm || !agree)) return;
    setLoading(true);
    window.setTimeout(() => {
      if (isSignup) signUp(name, email);
      else signIn(email, name);
      go("dashboard");
    }, 600);
  };

  return (
    <main>
      <div className="auth-shell">
        <div className="auth-side">
          <div style={{ position: "relative" }}>
            <ELogo size={36} />
          </div>
          <div>
            <div className="auth-side-quote">
              {isSignup ? "Start earning in less than 30 seconds." : "Welcome back. Pick up where you left off."}
            </div>
          </div>
          <div className="auth-side-foot">Portuguese platform · PSD2 compliant · No card required to start</div>
        </div>

        <form className="auth-form" onSubmit={submit}>
          <h2>{isSignup ? "Create your account" : "Welcome back"}</h2>
          <p className="sub">{isSignup ? "Free plan, no card required." : "Sign in to continue."}</p>

          {isSignup && (
            <div className="field">
              <label className="label">Full name</label>
              <input className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
            </div>
          )}
          <div className="field">
            <label className="label">Email</label>
            <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" required />
          </div>
          <div className="field">
            <label className="label">Password</label>
            <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min. 8 characters" minLength={8} required />
          </div>
          {isSignup && (
            <>
              <div className="field">
                <label className="label">Confirm password</label>
                <input className="input" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat your password" minLength={8} required />
              </div>
              <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--ink-2)", margin: "8px 0 20px" }}>
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} required />
                I agree to the <a style={{ color: "var(--blue)", cursor: "pointer" }} onClick={() => go("terms")}>Terms</a> and{" "}
                <a style={{ color: "var(--blue)", cursor: "pointer" }} onClick={() => go("privacy")}>Privacy Policy</a>
              </label>
            </>
          )}
          {!isSignup && (
            <div style={{ textAlign: "right", marginBottom: 16 }}>
              <a style={{ fontSize: 13, color: "var(--blue)", cursor: "pointer" }}>Forgot password</a>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading}>
            {loading ? "Please wait..." : isSignup ? "Create account" : "Sign in"}
          </button>

          <div className="auth-switch">
            {isSignup ? (
              <>Already have an account? <a onClick={() => go("login")}>Sign in</a></>
            ) : (
              <>Don't have an account yet? <a onClick={() => go("signup")}>Sign up</a></>
            )}
          </div>
        </form>
      </div>
    </main>
  );
}

export function DashboardPage() {
  const { user } = useAuth();
  const { go } = useRoute();
  if (!user) return <AuthWall />;
  const plan = PLANS_DATA.find((p) => p.id === user.plan)!;
  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="dash-grid">
            <div>
              <div className="dash-greeting mb-24">
                <h1>Hi, {user.name.split(" ")[0]}</h1>
                <p>Here's a snapshot of your activity.</p>
              </div>

              <div className="dash-balance mb-24">
                <div className="dash-balance-l">Available balance</div>
                <div className="dash-balance-v">{fmtEUR(user.balance)}</div>
                <div className="dash-balance-row">
                  <div className="dash-balance-item">
                    <div className="v">{fmtEUR(user.earnedToday)}</div>
                    <div className="l">Earned today</div>
                  </div>
                  <div className="dash-balance-item">
                    <div className="v">{user.tasksToday}/{plan.dailyTasks}</div>
                    <div className="l">Tasks today</div>
                  </div>
                  <div className="dash-balance-item">
                    <div className="v">{fmtEUR(user.totalEarned)}</div>
                    <div className="l">Total earned</div>
                  </div>
                </div>
              </div>

              <h3 style={{ fontSize: 16, marginBottom: 12 }}>Quick actions</h3>
              <div className="quick-actions mb-24">
                <button className="qa" onClick={() => go("tasks")}>
                  <div className="qa-icon"><SparkIcon size={20} /></div>
                  <div className="qa-title">View tasks</div>
                  <div className="qa-sub">{plan.dailyTasks - user.tasksToday} remaining</div>
                </button>
                <button className="qa" onClick={() => go("withdraw")}>
                  <div className="qa-icon"><BankIcon size={20} /></div>
                  <div className="qa-title">Make withdrawal</div>
                  <div className="qa-sub">Via IBAN in 1-3 days</div>
                </button>
                <button className="qa" onClick={() => go("plans")}>
                  <div className="qa-icon"><CardIcon size={20} /></div>
                  <div className="qa-title">Update plan</div>
                  <div className="qa-sub">Currently on {plan.name}</div>
                </button>
              </div>

              <h3 style={{ fontSize: 16, marginBottom: 12 }}>Plan & limits</h3>
              <div className="kpi-row">
                <div className="kpi">
                  <div className="kpi-l">Plan</div>
                  <div className="kpi-v">{plan.name}</div>
                  <div className="kpi-d">{plan.priceLabel}{plan.period}</div>
                </div>
                <div className="kpi">
                  <div className="kpi-l">Daily limit</div>
                  <div className="kpi-v">{plan.dailyTasks}</div>
                  <div className="kpi-d">tasks per day</div>
                </div>
                <div className="kpi">
                  <div className="kpi-l">Reward range</div>
                  <div className="kpi-v" style={{ fontSize: 18 }}>{fmtEUR(plan.rewardMin)} – {fmtEUR(plan.rewardMax)}</div>
                  <div className="kpi-d">per task</div>
                </div>
                <div className="kpi">
                  <div className="kpi-l">Withdrawal min</div>
                  <div className="kpi-v">{plan.withdrawalMin === 0 ? "None" : fmtEUR(plan.withdrawalMin)}</div>
                  <div className="kpi-d">{plan.id === "FREE" ? "balance accumulates" : "instant"}</div>
                </div>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: 16, marginBottom: 12 }}>Recent activity</h3>
              <div className="card card-pad">
                {user.completedTaskIds.length === 0 ? (
                  <div className="empty">No recent activity</div>
                ) : (
                  <div className="activity-list">
                    {user.completedTaskIds.slice(-5).reverse().map((id) => {
                      const t = TASKS_DATA.find((x) => x.id === id);
                      if (!t) return null;
                      return (
                        <div key={id} className="activity-item">
                          <div className="activity-icon"><CheckIcon size={18} /></div>
                          <div className="activity-body">
                            <div className="activity-title">{t.title}</div>
                            <div className="activity-meta">{t.platform} · just now</div>
                          </div>
                          <div className="activity-amount">+{fmtEUR(t.reward)}</div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

function AuthWall() {
  const { go } = useRoute();
  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="card card-pad-lg" style={{ textAlign: "center", maxWidth: 480, margin: "0 auto" }}>
            <h2 style={{ marginBottom: 8 }}>Sign in required</h2>
            <p style={{ color: "var(--ink-2)", marginBottom: 20 }}>Create a free account to access your dashboard.</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <button className="btn btn-ghost" onClick={() => go("login")}>Sign in</button>
              <button className="btn btn-primary" onClick={() => go("signup")}>Create account</button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function TasksPage() {
  const { user, recordTask } = useAuth();
  const { go } = useRoute();
  const [filter, setFilter] = useState<Platform | "All">("All");
  if (!user) return <AuthWall />;
  const plan = PLANS_DATA.find((p) => p.id === user.plan)!;
  const reachedLimit = user.tasksToday >= plan.dailyTasks;
  const list = filter === "All" ? TASKS_DATA : TASKS_DATA.filter((t) => t.platform === filter);

  const start = (id: string) => {
    if (reachedLimit) return;
    const t = TASKS_DATA.find((x) => x.id === id);
    if (!t) return;
    if (t.externalUrl) window.open(t.externalUrl, "_blank", "noopener,noreferrer");
    window.setTimeout(() => {
      recordTask(t.id, t.reward);
    }, 1200);
  };

  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="section-head" style={{ textAlign: "left", margin: "0 0 24px" }}>
            <h1 className="section-title" style={{ fontSize: 32 }}>Available tasks</h1>
            <p className="section-sub">Pick a task, complete it and get paid.</p>
          </div>

          <div className="kpi-row mb-24">
            <div className="kpi">
              <div className="kpi-l">Today</div>
              <div className="kpi-v">{user.tasksToday}</div>
              <div className="kpi-d">completed</div>
            </div>
            <div className="kpi">
              <div className="kpi-l">Total</div>
              <div className="kpi-v">€{user.totalEarned.toFixed(2)}</div>
              <div className="kpi-d">all-time earned</div>
            </div>
            <div className="kpi">
              <div className="kpi-l">Remaining</div>
              <div className="kpi-v">{Math.max(0, plan.dailyTasks - user.tasksToday)}</div>
              <div className="kpi-d">today's limit</div>
            </div>
            <div className="kpi">
              <div className="kpi-l">Done</div>
              <div className="kpi-v">{user.completedTaskIds.length}</div>
              <div className="kpi-d">all-time tasks</div>
            </div>
          </div>

          <div className="filters-row">
            {(["All", "Instagram", "TikTok", "YouTube", "ELEVO"] as const).map((p) => (
              <button key={p} className={`chip ${filter === p ? "chip--active" : ""}`} onClick={() => setFilter(p)}>
                {p}
              </button>
            ))}
          </div>

          {reachedLimit ? (
            <div className="card card-pad-lg" style={{ textAlign: "center" }}>
              <h3 style={{ marginBottom: 8 }}>Daily limit reached</h3>
              <p style={{ color: "var(--ink-2)", marginBottom: 20 }}>Upgrade your plan to unlock more tasks per day.</p>
              <button className="btn btn-gold" onClick={() => go("plans")}>Upgrade</button>
            </div>
          ) : (
            <div className="tasks-grid">
              {list.map((t) => {
                const done = user.completedTaskIds.includes(t.id);
                return (
                  <div key={t.id} className="task">
                    <div className="task-icon" style={{ background: t.platform === "ELEVO" ? "var(--navy)" : "#000" }}>
                      <PlatIcon platform={t.platform} size={22} />
                    </div>
                    <div className="task-body">
                      <div className="task-meta">
                        <span className="task-platform">{t.platform}</span>
                        <span className="task-min">· ~{t.estMinutes} min</span>
                      </div>
                      <div className="task-title">{t.title}</div>
                      <div className="task-desc">{t.description}</div>
                      <div className="task-foot">
                        <div>
                          <div className="task-reward">{fmtEUR(t.reward)}</div>
                          <span className="task-reward-sub">per task</span>
                        </div>
                        <button
                          className={`btn ${done ? "btn-ghost" : "btn-primary"} btn-sm`}
                          disabled={done || reachedLimit}
                          onClick={() => start(t.id)}
                        >
                          {done ? "Done" : "Start"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function PlansPage() {
  const { user, upgrade } = useAuth();
  const { go } = useRoute();

  const onChoose = (p: Plan) => {
    if (p === "FREE") {
      upgrade("FREE");
      go("dashboard");
      return;
    }
    goCheckout(p);
    window.setTimeout(() => {
      upgrade(p);
      go("dashboard");
    }, 1500);
  };

  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-eyebrow">Pricing</div>
            <h1 className="section-title">Choose your plan</h1>
            <p className="section-sub">Start for free or unlock the full potential. One-time payment, no monthly fees.</p>
          </div>

          <div className="plans-grid">
            {PLANS_DATA.map((p) => {
              const isCurrent = user?.plan === p.id;
              return (
                <div key={p.id} className={`plan ${p.highlight ? "plan--highlight" : ""}`}>
                  {p.badge && <div className="plan-badge">{p.badge}</div>}
                  <div className="plan-name">{p.name}</div>
                  <div className="plan-price-row">
                    <div className="plan-price">{p.priceLabel}</div>
                    <div className="plan-period">{p.period}</div>
                  </div>
                  <div className="plan-tag">
                    {p.dailyTasks} task{p.dailyTasks === 1 ? "" : "s"} per day · rewards {fmtEUR(p.rewardMin)} – {fmtEUR(p.rewardMax)}
                  </div>
                  <div className="plan-divider" />
                  <ul className="plan-list">
                    {p.perks.map((perk) => (
                      <li key={perk} className="plan-list-item">
                        <CheckIcon size={16} /> {perk}
                      </li>
                    ))}
                    {p.missing.map((m) => (
                      <li key={m} className="plan-list-item muted">
                        <XIcon size={16} /> {m}
                      </li>
                    ))}
                  </ul>
                  <div className="plan-foot">
                    <button
                      className={`btn btn-block ${p.highlight ? "btn-gold" : "btn-primary"}`}
                      onClick={() => onChoose(p.id)}
                      disabled={isCurrent}
                    >
                      {isCurrent ? "Current plan" : p.id === "FREE" ? "Start free" : `Upgrade to ${p.name}`}
                    </button>
                    {p.cardRequired && <div className="plan-foot-note">Secure payment via SumUp · PSD2 compliant</div>}
                    {!p.cardRequired && <div className="plan-foot-note">No card required</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function WithdrawPage() {
  const { user, withdraw } = useAuth();
  const { go } = useRoute();
  if (!user) return <AuthWall />;
  const plan = PLANS_DATA.find((p) => p.id === user.plan)!;
  const min = plan.withdrawalMin;
  const max = user.balance;
  const [amount, setAmount] = useState<number>(Math.max(min, 10));
  const [iban, setIban] = useState("");
  const [holder, setHolder] = useState(user.name);
  const [validating, setValidating] = useState(false);

  const fee = +(amount * 0.01).toFixed(2);
  const total = +(amount - fee).toFixed(2);
  const validIban = iban.replace(/\s/g, "").length >= 15;
  const canSubmit = amount >= min && amount <= max && validIban && holder.length > 1;

  const submit = () => {
    if (!canSubmit) return;
    setValidating(true);
    window.setTimeout(() => {
      withdraw(amount);
      go("withdraw-success");
    }, 900);
  };

  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="section-head" style={{ textAlign: "left", margin: "0 0 24px" }}>
            <h1 className="section-title" style={{ fontSize: 32 }}>Withdraw balance</h1>
            <p className="section-sub">Get your money by IBAN in 1-3 business days.</p>
          </div>

          <div className="withdraw-grid">
            <div className="card card-pad-lg">
              <h3 style={{ fontSize: 16, marginBottom: 16 }}>Withdrawal details</h3>
              <div className="field">
                <label className="label">Amount to withdraw</label>
                <input
                  className="input"
                  type="number"
                  min={min}
                  max={max}
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                />
                <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 6 }}>
                  Minimum: {fmtEUR(min)} · Available: {fmtEUR(max)}
                  {plan.id !== "FREE" && " · No minimum for PRO/MAX"}
                </div>
              </div>
              <div className="field">
                <label className="label">IBAN</label>
                <input className="input" type="text" value={iban} onChange={(e) => setIban(e.target.value)} placeholder="PT50 0000 0000 0000 0000 0000 0" />
              </div>
              <div className="field">
                <label className="label">Account holder</label>
                <input className="input" type="text" value={holder} onChange={(e) => setHolder(e.target.value)} />
              </div>
              <button className="btn btn-primary btn-block btn-lg" onClick={submit} disabled={!canSubmit || validating}>
                {validating ? "Validating IBAN..." : "Confirm withdrawal"}
              </button>
            </div>

            <div className="withdraw-summary">
              <div className="card card-pad">
                <h3 style={{ fontSize: 16, marginBottom: 16 }}>Summary</h3>
                <div className="summary-row">
                  <span className="l">Available balance</span>
                  <span className="v">{fmtEUR(max)}</span>
                </div>
                <div className="summary-divider" style={{ margin: "12px 0" }} />
                <div className="summary-row">
                  <span className="l">Amount</span>
                  <span className="v">{fmtEUR(amount)}</span>
                </div>
                <div className="summary-row">
                  <span className="l">Processing fee (1%)</span>
                  <span className="v">−{fmtEUR(fee)}</span>
                </div>
                <div className="summary-divider" />
                <div className="summary-row total">
                  <span className="l">Total to receive</span>
                  <span className="v">{fmtEUR(total)}</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 12 }}>
                  1-2 business days for PT IBANs. 2-3 business days for BR IBANs.
                </div>
              </div>
              <button className="btn btn-ghost btn-block" onClick={() => go("dashboard")}>Cancel</button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function WithdrawSuccessPage() {
  const { go } = useRoute();
  const ref = "WD-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="success-screen">
            <div className="success-icon"><CheckIcon size={36} /></div>
            <h1>Withdrawal sent!</h1>
            <p>Your request has been received. You'll get paid by IBAN in 1-3 business days.</p>
            <div className="success-ref">
              <div className="success-ref-l">Reference</div>
              <div className="success-ref-v">{ref}</div>
            </div>
            <button className="btn btn-primary btn-block" onClick={() => go("dashboard")}>Back to dashboard</button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function PartnersPage() {
  const { go } = useRoute();
  return (
    <main>
      <section className="partners-hero">
        <div className="container">
          <div className="partners-badge">20 spots available</div>
          <h1 className="section-title">Partner Program</h1>
          <p className="section-sub" style={{ maxWidth: 620, margin: "12px auto 0" }}>
            Earn €1-€5 for each post that brings new active users.
          </p>
          <div style={{ marginTop: 24, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn btn-gold btn-lg" onClick={() => go("partner-apply")}>Apply to the program</button>
            <button className="btn btn-ghost btn-lg" onClick={() => go("how")}>How it works</button>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">Commission structure</h2>
            <p className="section-sub">Per approved post, paid monthly via IBAN.</p>
          </div>
          <div className="kpi-row" style={{ maxWidth: 720, margin: "0 auto" }}>
            {PARTNER_COMMISSIONS.map((c) => (
              <div key={c.plan} className="kpi" style={{ textAlign: "center" }}>
                <div className="kpi-l">{c.plan} plan</div>
                <div className="kpi-v" style={{ color: "var(--green)" }}>{c.amount}</div>
                <div className="kpi-d">per approved post</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="partners-grid">
            <div className="card card-pad-lg">
              <h3 style={{ fontSize: 18, marginBottom: 12 }}>Benefits</h3>
              <ul style={{ paddingLeft: 18, color: "var(--ink-2)", lineHeight: 1.9 }}>
                {PARTNER_BENEFITS.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="card card-pad-lg">
              <h3 style={{ fontSize: 18, marginBottom: 12 }}>Requirements</h3>
              <ul style={{ paddingLeft: 18, color: "var(--ink-2)", lineHeight: 1.9 }}>
                {PARTNER_REQUIREMENTS.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export function PartnerApplyPage() {
  const { go } = useRoute();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [handle, setHandle] = useState("");
  const [followers, setFollowers] = useState<number>(0);
  const [profile, setProfile] = useState("");
  const [why, setWhy] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    window.setTimeout(() => go("dashboard"), 1800);
  };

  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="section-head" style={{ textAlign: "left", margin: "0 0 24px" }}>
            <h1 className="section-title" style={{ fontSize: 32 }}>Partner Application</h1>
            <p className="section-sub">Fill out the form. Response within 48h.</p>
          </div>

          {sent ? (
            <div className="success-screen">
              <div className="success-icon"><CheckIcon size={36} /></div>
              <h1>Application sent!</h1>
              <p>We'll review your application and get back to you within 48 hours.</p>
            </div>
          ) : (
            <form className="card card-pad-lg" style={{ maxWidth: 720, margin: "0 auto" }} onSubmit={submit}>
              <div className="field">
                <label className="label">Full name</label>
                <input className="input" required value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="field">
                <label className="label">Contact email</label>
                <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="field">
                <label className="label">Instagram/TikTok username</label>
                <input className="input" required value={handle} onChange={(e) => setHandle(e.target.value)} placeholder="@yourhandle" />
              </div>
              <div className="field">
                <label className="label">Number of followers</label>
                <input className="input" type="number" required min={5000} value={followers} onChange={(e) => setFollowers(parseInt(e.target.value) || 0)} placeholder="Minimum 5,000" />
                {followers > 0 && followers < 5000 && (
                  <div style={{ fontSize: 12, color: "var(--red)", marginTop: 6 }}>Minimum 5,000 followers required.</div>
                )}
              </div>
              <div className="field">
                <label className="label">Profile link</label>
                <input className="input" type="url" required value={profile} onChange={(e) => setProfile(e.target.value)} placeholder="https://instagram.com/yourhandle" />
              </div>
              <div className="field">
                <label className="label">Why become a partner?</label>
                <textarea className="textarea" required value={why} onChange={(e) => setWhy(e.target.value)} placeholder="Tell us a bit about your audience and content style..." />
              </div>
              <button className="btn btn-primary btn-block btn-lg" type="submit">Submit application</button>
              <button className="btn btn-ghost btn-block mt-16" type="button" onClick={() => go("partners")}>Back</button>
            </form>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function SupportPage() {
  const { go } = useRoute();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    window.setTimeout(() => {
      setSent(false);
      setName(""); setEmail(""); setSubject(""); setMessage("");
    }, 3000);
  };

  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="section-head" style={{ textAlign: "left", margin: "0 0 24px" }}>
            <h1 className="section-title" style={{ fontSize: 32 }}>Support</h1>
            <p className="section-sub">We're here to help. Response within 24h.</p>
          </div>

          <div className="support-grid">
            <form className="card card-pad-lg" onSubmit={submit}>
              {sent ? (
                <div style={{ textAlign: "center", padding: 32 }}>
                  <div className="success-icon" style={{ margin: "0 auto 16px" }}><CheckIcon size={32} /></div>
                  <h3>Message sent</h3>
                  <p style={{ color: "var(--ink-2)", marginTop: 8 }}>We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <>
                  <div className="field">
                    <label className="label">Your name</label>
                    <input className="input" required value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="field">
                    <label className="label">Email</label>
                    <input className="input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div className="field">
                    <label className="label">Subject</label>
                    <input className="input" required value={subject} onChange={(e) => setSubject(e.target.value)} />
                  </div>
                  <div className="field">
                    <label className="label">Message</label>
                    <textarea className="textarea" required value={message} onChange={(e) => setMessage(e.target.value)} />
                  </div>
                  <button className="btn btn-primary btn-block btn-lg" type="submit">Send message</button>
                </>
              )}
            </form>

            <div>
              <div className="card card-pad-lg mb-16">
                <h3 style={{ fontSize: 16, marginBottom: 12 }}>Other contacts</h3>
                <div className="support-contact-list">
                  <div className="support-contact">
                    <div className="support-contact-icon"><PartnerIcon size={18} /></div>
                    <div>
                      <div className="support-contact-l">Email</div>
                      <div className="support-contact-v">support@elevo.app</div>
                    </div>
                  </div>
                  <div className="support-contact">
                    <div className="support-contact-icon"><SparkIcon size={18} /></div>
                    <div>
                      <div className="support-contact-l">Response time</div>
                      <div className="support-contact-v">Within 24 hours</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card card-pad-lg">
                <h3 style={{ fontSize: 16, marginBottom: 12 }}>FAQ</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    { q: "How do I earn?", a: "Pick a task, complete it, submit proof." },
                    { q: "When do I get paid?", a: "1-3 business days to your IBAN." },
                    { q: "Can I cancel?", a: "Yes, anytime. No monthly fees." },
                  ].map((f) => (
                    <div key={f.q} className="faq-item" style={{ padding: 12 }}>
                      <div className="faq-q" style={{ fontSize: 14, marginBottom: 4 }}>{f.q}</div>
                      <div className="faq-a" style={{ fontSize: 13 }}>{f.a}</div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 14, textAlign: "center" }}>
                  Portuguese platform with support in PT-PT and PT-BR.
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-32">
            <button className="btn btn-ghost" onClick={() => go("home")}>Back to home</button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function AdminPage() {
  const { go } = useRoute();
  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="section-head" style={{ textAlign: "left", margin: "0 0 24px" }}>
            <h1 className="section-title" style={{ fontSize: 32 }}>ELEVO Admin</h1>
            <p className="section-sub">Platform overview.</p>
          </div>

          <div className="kpi-row mb-24">
            <div className="kpi">
              <div className="kpi-l">Active users</div>
              <div className="kpi-v">52,348</div>
              <div className="kpi-d">+1,284 this week</div>
            </div>
            <div className="kpi">
              <div className="kpi-l">Completed tasks</div>
              <div className="kpi-v">418,902</div>
              <div className="kpi-d">last 30 days</div>
            </div>
            <div className="kpi">
              <div className="kpi-l">Pending payout</div>
              <div className="kpi-v">€14,820</div>
              <div className="kpi-d">across 312 users</div>
            </div>
            <div className="kpi">
              <div className="kpi-l">Revenue</div>
              <div className="kpi-v">€38,560</div>
              <div className="kpi-d">last 30 days</div>
            </div>
          </div>

          <div className="card mb-24">
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--line)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontSize: 16 }}>Pending withdrawals</h3>
              <Tag color="blue">Demo</Tag>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Amount</th>
                    <th>IBAN</th>
                    <th>Status</th>
                    <th style={{ textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { user: "Maria Silva", amount: "€42.30", iban: "PT50 ****6789", status: "pending" },
                    { user: "João Santos", amount: "€18.00", iban: "PT50 ****2341", status: "pending" },
                    { user: "Ana Costa", amount: "€120.50", iban: "BR15 ****0088", status: "pending" },
                  ].map((r) => (
                    <tr key={r.user}>
                      <td><strong>{r.user}</strong></td>
                      <td>{r.amount}</td>
                      <td style={{ fontFamily: "monospace", fontSize: 13 }}>{r.iban}</td>
                      <td><span className="badge badge--pending">Pending</span></td>
                      <td>
                        <div className="row-actions" style={{ justifyContent: "flex-end" }}>
                          <button className="icon-btn" title="Approve"><CheckIcon size={16} /></button>
                          <button className="icon-btn danger" title="Reject">×</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--line)" }}>
              <h3 style={{ fontSize: 16 }}>Recent tasks</h3>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Task</th>
                    <th>User</th>
                    <th>Plan</th>
                    <th>Reward</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { t: "Follow @elevo_oficial on Instagram", u: "Maria Silva", p: "PRO", r: "€0.10", s: "ok" },
                    { t: "Watch the YouTube video", u: "João Santos", p: "FREE", r: "€0.30", s: "ok" },
                    { t: "Share the official ELEVO video", u: "Ana Costa", p: "MAX", r: "€1.50", s: "pending" },
                    { t: "Like the launch post", u: "Rui Pereira", p: "PRO", r: "€0.15", s: "ok" },
                  ].map((r, i) => (
                    <tr key={i}>
                      <td>{r.t}</td>
                      <td><strong>{r.u}</strong></td>
                      <td><Tag color={r.p === "MAX" ? "gold" : r.p === "PRO" ? "blue" : "default"}>{r.p}</Tag></td>
                      <td><strong>{r.r}</strong></td>
                      <td><span className={`badge ${r.s === "ok" ? "badge--ok" : "badge--pending"}`}>{r.s === "ok" ? "Approved" : "Pending"}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center mt-32">
            <button className="btn btn-ghost" onClick={() => go("home")}>Back to home</button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function StaticPage({ kind }: { kind: "terms" | "privacy" }) {
  const { go } = useRoute();
  const isTerms = kind === "terms";
  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="static-page">
            <h1>{isTerms ? "Terms and Conditions" : "Privacy Policy"}</h1>
            <div className="updated">Last updated: {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</div>

            {isTerms ? (
              <>
                <h2>1. Acceptance</h2>
                <p>By accessing and using ELEVO, you agree to be bound by these Terms and Conditions. If you do not agree, you must not use the platform.</p>
                <h2>2. Eligibility</h2>
                <p>You must be at least 18 years old to use ELEVO. By creating an account, you confirm that you meet this requirement.</p>
                <h2>3. Plans and payments</h2>
                <p>ELEVO offers three plans: FREE (€0), PRO (€9.99 one-time) and MAX (€14.99 one-time). PRO and MAX payments are processed via SumUp. All sales are final unless required otherwise by law.</p>
                <h2>4. Rewards and withdrawals</h2>
                <p>Rewards are credited to your internal balance after task approval. Withdrawals are processed to the IBAN you provide, within 1-3 business days. Minimum withdrawal is €10 for the FREE plan; PRO and MAX have no minimum.</p>
                <h2>5. Prohibited behaviour</h2>
                <p>You may not submit fraudulent proofs, create multiple accounts, or use automated tools to interact with social platforms in violation of their terms.</p>
                <h2>6. Termination</h2>
                <p>We may suspend or terminate accounts that violate these terms. You can close your account at any time from your profile.</p>
              </>
            ) : (
              <>
                <h2>1. Data we collect</h2>
                <p>We collect the information you provide at sign-up (name, email) and the data required to process withdrawals (IBAN, account holder name). We do not store card data — payments are handled by SumUp.</p>
                <h2>2. How we use your data</h2>
                <p>We use your data to operate the platform, process withdrawals, and prevent abuse. We do not sell your data to third parties.</p>
                <h2>3. Cookies</h2>
                <p>We use essential cookies to keep you signed in. We do not use third-party tracking cookies.</p>
                <h2>4. Your rights</h2>
                <p>You can request a copy, correction or deletion of your data at any time by contacting support@elevo.app.</p>
                <h2>5. Security</h2>
                <p>Passwords are stored using industry-standard hashing. All traffic is served over HTTPS.</p>
              </>
            )}

            <button className="btn btn-ghost mt-24" onClick={() => go("home")}>Back to home</button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Footer() {
  const { go } = useRoute();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <div className="nav-logo-mark" style={{ background: "var(--gold)", color: "var(--navy)" }}>E</div>
              ELEVO
            </div>
            <div className="footer-tag">Premium task-rewards platform. Made in Portugal. Available in PT and BR.</div>
          </div>
          {Object.entries(FOOTER_LINKS).map(([h, links]) => (
            <div key={h}>
              <div className="footer-h">{h}</div>
              {links.map((l) => (
                <a
                  key={l}
                  className="footer-link"
                  onClick={() => {
                    if (l === "How it works") go("how");
                    else if (l === "Plans") go("plans");
                    else if (l === "Partners") go("partners");
                    else if (l === "Support") go("support");
                    else if (l === "Terms") go("terms");
                    else if (l === "Privacy") go("privacy");
                  }}
                >
                  {l}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <div>© {new Date().getFullYear()} ELEVO. All rights reserved.</div>
          <div>PSD2 compliant · SumUp payments · Secure by design</div>
        </div>
      </div>
    </footer>
  );
}
