"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, type User } from "firebase/auth";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Download, Lock, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoadingState } from "@/components/ui/loading";
import { getFirebaseAuth } from "@/lib/firebase/client";
import {
  deriveThemes,
  fetchAdminOverview,
  fetchResponseSummaries
} from "@/lib/services/admin-service";
import { downloadCsv, responsesToCsv } from "@/lib/admin/export";
import type { AdminOverview, ResponseSummary } from "@/types/admin";

function MetricCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-border bg-white p-5 shadow-line">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-text">{value}</p>
    </div>
  );
}

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const auth = getFirebaseAuth();
      if (!auth) throw new Error("Admin sign-in is temporarily unavailable.");
      await signInWithEmailAndPassword(auth, email, password);
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container max-w-md py-16">
      <form onSubmit={login} className="rounded-lg border border-border bg-white p-6 shadow-soft">
        <Lock className="mb-5 text-accent" aria-hidden="true" />
        <h1 className="text-2xl font-semibold text-text">Admin dashboard</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Sign in with a Firebase admin account that has the required custom claims.
        </p>
        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-2 block text-sm font-semibold text-text">
              Email
            </label>
            <Input
              id="admin-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="mb-2 block text-sm font-semibold text-text">
              Password
            </label>
            <Input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
        </div>
        {error ? <p className="mt-4 text-sm text-danger">{error}</p> : null}
        <Button type="submit" className="mt-6 w-full" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </div>
  );
}

export function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [responses, setResponses] = useState<ResponseSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    let cancelled = false;
    const auth = getFirebaseAuth();
    if (!auth) {
      queueMicrotask(() => {
        if (!cancelled) setAuthReady(true);
      });
      return () => {
        cancelled = true;
      };
    }
    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
  }, []);

  useEffect(() => {
    if (!user) return;
    async function load() {
      setLoading(true);
      try {
        const [nextOverview, nextResponses] = await Promise.all([
          fetchAdminOverview(),
          fetchResponseSummaries()
        ]);
        setOverview(nextOverview);
        setResponses(nextResponses);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user]);

  const filtered = useMemo(() => {
    return responses.filter((response) => {
      const statusMatch = statusFilter === "all" || response.status === statusFilter;
      const text =
        `${response.sessionId} ${response.segment?.examType ?? ""} ${response.segment?.ageRange ?? ""}`.toLowerCase();
      return statusMatch && text.includes(query.toLowerCase());
    });
  }, [query, responses, statusFilter]);

  const themes = useMemo(() => deriveThemes(filtered), [filtered]);

  const chartData = useMemo(
    () => [
      {
        name: "Pressure",
        value: Math.round(
          (filtered.reduce((s, r) => s + (r.derivedIndices?.pressureLoad ?? 0), 0) /
            (filtered.length || 1)) *
            100
        )
      },
      {
        name: "Burden",
        value: Math.round(
          (filtered.reduce((s, r) => s + (r.derivedIndices?.emotionalBurden ?? 0), 0) /
            (filtered.length || 1)) *
            100
        )
      },
      {
        name: "Support",
        value: Math.round(
          (filtered.reduce((s, r) => s + (r.derivedIndices?.supportGap ?? 0), 0) /
            (filtered.length || 1)) *
            100
        )
      },
      {
        name: "Digital",
        value: Math.round(
          (filtered.reduce((s, r) => s + (r.derivedIndices?.digitalDysregulation ?? 0), 0) /
            (filtered.length || 1)) *
            100
        )
      }
    ],
    [filtered]
  );

  if (!authReady) {
    return (
      <div className="container max-w-4xl py-16">
        <LoadingState label="Checking admin authentication" />
      </div>
    );
  }

  if (!user) return <AdminLogin />;

  return (
    <div className="container max-w-7xl py-10">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">Admin</p>
          <h1 className="mt-2 text-4xl font-semibold text-text">Research dashboard</h1>
          <p className="mt-2 text-muted">
            Aggregate-first monitoring for a privacy-sensitive research study.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => downloadCsv("student-experience-responses.csv", responsesToCsv(filtered))}
          >
            <Download size={18} aria-hidden="true" /> Export CSV
          </Button>
          <Button variant="ghost" onClick={() => signOut(getFirebaseAuth()!)}>
            Sign out
          </Button>
        </div>
      </div>

      {loading ? <LoadingState label="Loading admin dashboard" className="mb-6" /> : null}

      <div className="grid gap-4 md:grid-cols-5">
        <MetricCard label="Starts" value={overview?.starts ?? 0} />
        <MetricCard label="Submissions" value={overview?.submissions ?? 0} />
        <MetricCard label="Completion" value={`${overview?.completionRate ?? 0}%`} />
        <MetricCard label="Study updates" value={overview?.waitlistOptIns ?? 0} />
        <MetricCard label="Safety opens" value={overview?.safetyResourceOpens ?? 0} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <section className="rounded-lg border border-border bg-white p-5 shadow-line">
          <h2 className="text-xl font-semibold text-text">Average research signals</h2>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="value" fill="#2D7D78" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-lg border border-border bg-white p-5 shadow-line">
          <h2 className="text-xl font-semibold text-text">Completion signal view</h2>
          <p className="mt-2 text-sm text-muted">
            Uses live response rows when present. Empty states stay empty rather than inventing
            data.
          </p>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={filtered.map((response, index) => ({
                  name: String(index + 1),
                  completion: Math.round((response.qualitySignals?.completionPercent ?? 0) * 100)
                }))}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line dataKey="completion" stroke="#4B5EAA" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.65fr]">
        <section className="rounded-lg border border-border bg-white p-5 shadow-line">
          <div className="mb-4 flex flex-col gap-3 md:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">Search responses</span>
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                size={18}
                aria-hidden="true"
              />
              <Input
                className="pl-10"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by session or segment"
              />
            </label>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="min-h-12 rounded-md border border-border bg-white px-4 text-sm"
              aria-label="Filter by status"
            >
              <option value="all">All statuses</option>
              <option value="in_progress">In progress</option>
              <option value="submitted">Submitted</option>
              <option value="abandoned">Abandoned</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-muted">
                <tr className="border-b border-border">
                  <th className="py-3">Session</th>
                  <th>Status</th>
                  <th>Exam</th>
                  <th>Age</th>
                  <th>Completion</th>
                  <th>Support gap</th>
                  <th>Digital</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((response) => (
                  <tr key={response.id} className="border-b border-border/70">
                    <td className="max-w-[180px] truncate py-3 font-medium text-text">
                      {response.sessionId}
                    </td>
                    <td>{response.status}</td>
                    <td>{response.segment?.examType ?? "unknown"}</td>
                    <td>{response.segment?.ageRange ?? "unknown"}</td>
                    <td>{Math.round((response.qualitySignals?.completionPercent ?? 0) * 100)}%</td>
                    <td>{Math.round((response.derivedIndices?.supportGap ?? 0) * 100)}</td>
                    <td>
                      {Math.round((response.derivedIndices?.digitalDysregulation ?? 0) * 100)}
                    </td>
                  </tr>
                ))}
                {!filtered.length ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-muted">
                      No responses match the current filters.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-lg border border-border bg-white p-5 shadow-line">
          <h2 className="text-xl font-semibold text-text">Theme monitor</h2>
          <div className="mt-4 space-y-3">
            {themes.map((theme) => (
              <div key={theme.label} className="rounded-md bg-surface-subtle p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-text">{theme.label}</span>
                  <span className="text-sm text-muted">{theme.count}</span>
                </div>
              </div>
            ))}
            {!themes.length ? (
              <p className="leading-7 text-muted">
                Themes appear after submitted responses have derived indices.
              </p>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  );
}
