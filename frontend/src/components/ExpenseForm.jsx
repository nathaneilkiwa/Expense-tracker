import { useState } from "react";
import API from "../services/api";
import { CATEGORIES } from "../pages/Dashboard";

const CATEGORY_META = {
  Food:          { icon: "⬡" },
  Transport:     { icon: "◆" },
  Shopping:      { icon: "▲" },
  Entertainment: { icon: "●" },
  Other:         { icon: "■" },
};

function ExpenseForm({ fetchExpenses }) {
  const [title, setTitle]       = useState("");
  const [amount, setAmount]     = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate]         = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError("");

    if (!title.trim()) {
      setValidationError("Title is required.");
      return;
    }
    if (!amount || Number(amount) <= 0) {
      setValidationError("Please enter a valid amount.");
      return;
    }

    setSubmitting(true);
    try {
      await API.post("/expenses", { title, amount, category, date });
      setTitle("");
      setAmount("");
      setCategory("Food");
      setDate("");
      fetchExpenses();
    } catch (err) {
      console.error(err);
      setValidationError("Failed to save expense. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>

      {/* Validation error banner */}
      {validationError && (
        <div className="mb-5 flex items-center gap-2.5 px-4 py-3 bg-red-50 border border-red-100 rounded-xl">
          <span className="text-red-400 text-sm">⚠</span>
          <p className="text-sm text-red-600 font-medium">{validationError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* ── Title ───────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="title"
            className="text-[11px] font-semibold tracking-widest uppercase text-slate-400 font-mono"
          >
            Title <span className="text-red-400">*</span>
          </label>
          <input
            id="title"
            type="text"
            placeholder="e.g. Groceries"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2.5 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl outline-none placeholder-slate-300 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 transition-all duration-150"
          />
        </div>

        {/* ── Amount ──────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="amount"
            className="text-[11px] font-semibold tracking-widest uppercase text-slate-400 font-mono"
          >
            Amount <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-mono font-semibold select-none">
              R
            </span>
            <input
              id="amount"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full pl-8 pr-4 py-2.5 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl outline-none placeholder-slate-300 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 transition-all duration-150 font-mono"
            />
          </div>
        </div>

        {/* ── Category ────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="category"
            className="text-[11px] font-semibold tracking-widest uppercase text-slate-400 font-mono"
          >
            Category
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 select-none pointer-events-none">
              {CATEGORY_META[category]?.icon}
            </span>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full pl-8 pr-9 py-2.5 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl outline-none appearance-none cursor-pointer focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 transition-all duration-150"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {/* Custom chevron */}
            <svg
              className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* ── Date ────────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="date"
            className="text-[11px] font-semibold tracking-widest uppercase text-slate-400 font-mono"
          >
            Date
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-2.5 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 transition-all duration-150"
          />
        </div>

      </div>

      {/* ── Footer row ──────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between mt-5 pt-5 border-t border-slate-100">
        <p className="text-[11px] font-mono text-slate-300 tracking-wide uppercase">
          <span className="text-red-400">*</span> Required fields
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-slate-900 hover:bg-slate-700 disabled:bg-slate-300 text-white text-sm font-semibold rounded-xl transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 cursor-pointer disabled:cursor-not-allowed"
        >
          {submitting ? (
            <>
              <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Saving…
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Expense
            </>
          )}
        </button>
      </div>

    </form>
  );
}

export default ExpenseForm;