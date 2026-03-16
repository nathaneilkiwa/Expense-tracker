import { useCallback, useEffect, useMemo, useState } from "react";
import API from "../services/api";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";

export const CATEGORIES = ["Food", "Transport", "Shopping", "Entertainment", "Other"];

const ZAR = new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR" });

const CATEGORY_META = {
  All:           { icon: "◈", dot: "bg-slate-400" },
  Food:          { icon: "⬡", dot: "bg-amber-400" },
  Transport:     { icon: "◆", dot: "bg-blue-400" },
  Shopping:      { icon: "▲", dot: "bg-violet-400" },
  Entertainment: { icon: "●", dot: "bg-pink-400" },
  Other:         { icon: "■", dot: "bg-slate-400" },
};

function StatCard({ label, value, sub, accentClass }) {
  return (
    <div className="relative bg-white rounded-2xl border border-slate-200 p-7 overflow-hidden shadow-sm">
      {/* Top accent bar */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 ${accentClass}`} />
      <p className="text-[11px] font-semibold tracking-widest uppercase text-slate-400 font-mono">
        {label}
      </p>
      <p className="mt-2 text-4xl font-bold text-slate-900 tracking-tight leading-none">
        {value}
      </p>
      {sub && (
        <p className="mt-2 text-xs text-slate-400 font-mono tracking-wide">{sub}</p>
      )}
    </div>
  );
}

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await API.get("/expenses");
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load expenses. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchExpenses(); }, [fetchExpenses]);

  const filteredExpenses = useMemo(
    () => categoryFilter === "All"
      ? expenses
      : expenses.filter((e) => e.category === categoryFilter),
    [expenses, categoryFilter]
  );

  const totalExpenses = useMemo(
    () => expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0),
    [expenses]
  );

  const monthlyTotal = useMemo(() => {
    const now = new Date();
    return expenses
      .filter((e) => {
        if (!e.date) return false;
        const d = new Date(e.date);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      })
      .reduce((sum, e) => sum + Number(e.amount || 0), 0);
  }, [expenses]);

  const filteredTotal = useMemo(
    () => filteredExpenses.reduce((sum, e) => sum + Number(e.amount || 0), 0),
    [filteredExpenses]
  );

  const monthName = new Date().toLocaleString("default", { month: "long" });
  const dateLabel = new Date()
    .toLocaleDateString("en-ZA", { weekday: "short", day: "numeric", month: "short", year: "numeric" })
    .toUpperCase();

  // ── Loading ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 mx-auto rounded-full border-2 border-slate-200 border-t-slate-900 animate-spin" />
          <p className="mt-4 text-[11px] font-mono tracking-widest text-slate-400 uppercase">
            Loading Expenses
          </p>
        </div>
      </div>
    );
  }

  // ── Error ──────────────────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="bg-white border border-red-100 rounded-2xl p-12 max-w-sm w-full text-center shadow-sm">
          <span className="text-3xl">⚠</span>
          <p className="mt-4 text-sm font-semibold text-red-600">{error}</p>
          <button
            onClick={fetchExpenses}
            className="mt-6 px-6 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-700 transition-colors duration-150"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ── Dashboard ──────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50">

      {/* ── Top navigation bar ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-slate-900 h-14 px-6 flex items-center justify-between">
        <span className="font-mono text-[13px] font-semibold tracking-[0.15em] text-white uppercase">
          ExpenseTracker
        </span>
        <span className="font-mono text-[11px] tracking-widest text-slate-500 hidden sm:block">
          {dateLabel}
        </span>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">

        {/* ── Page heading ───────────────────────────────────────────────── */}
        <div className="mb-10">
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 tracking-tight leading-[1.05]">
            Your Finances,
            <br />
            <span className="text-slate-300">at a glance.</span>
          </h1>
          <p className="mt-4 text-sm text-slate-400 font-mono tracking-wide">
            {expenses.length} total transactions recorded
          </p>
        </div>

        {/* ── Stat cards ─────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <StatCard
            label="All-Time Total"
            value={ZAR.format(totalExpenses)}
            sub={`${expenses.length} transactions`}
            accentClass="bg-gradient-to-r from-slate-900 to-slate-600"
          />
          <StatCard
            label={`${monthName} Spending`}
            value={ZAR.format(monthlyTotal)}
            sub="Current month only"
            accentClass="bg-gradient-to-r from-blue-500 to-indigo-500"
          />
        </div>

        {/* ── Add new expense ─────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7 mb-6">
          <p className="text-[11px] font-semibold tracking-widest uppercase text-slate-400 font-mono mb-5">
            New Entry
          </p>
          <ExpenseForm fetchExpenses={fetchExpenses} categories={CATEGORIES} />
        </div>

        {/* ── Category filter tabs ─────────────────────────────────────────── */}
        <div className="flex flex-wrap gap-2 mb-4">
          {["All", ...CATEGORIES].map((cat) => {
            const active = categoryFilter === cat;
            const meta = CATEGORY_META[cat];
            return (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`
                  flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium
                  transition-all duration-150 cursor-pointer
                  ${active
                    ? "bg-slate-900 text-white border border-slate-900"
                    : "bg-white text-slate-500 border border-slate-200 hover:border-slate-400 hover:text-slate-700"
                  }
                `}
              >
                <span className={`text-[9px] ${active ? "text-white" : ""}`}>
                  {meta.icon}
                </span>
                {cat}
              </button>
            );
          })}
        </div>

        {/* ── Result count + filtered total ───────────────────────────────── */}
        <div className="flex items-center justify-between px-1 mb-4">
          <span className="text-[11px] font-mono tracking-widest text-slate-400 uppercase">
            {filteredExpenses.length} {filteredExpenses.length === 1 ? "result" : "results"}
          </span>
          {categoryFilter !== "All" && (
            <span className="text-sm font-semibold font-mono text-slate-700">
              {ZAR.format(filteredTotal)}
            </span>
          )}
        </div>

        {/* ── Expense list ─────────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <ExpenseList expenses={filteredExpenses} fetchExpenses={fetchExpenses} />
        </div>

        {/* ── Footer ───────────────────────────────────────────────────────── */}
        <p className="text-center mt-12 text-[11px] font-mono tracking-widest text-slate-300 uppercase">
          ExpenseTracker · {new Date().getFullYear()}
        </p>

      </main>
    </div>
  );
}