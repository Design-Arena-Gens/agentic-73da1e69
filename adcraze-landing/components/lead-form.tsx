"use client";

import { useState } from "react";

type LeadFormState = {
  fullName: string;
  email: string;
  company: string;
  monthlyAdSpend: string;
  primaryGoal: string;
};

const initialState: LeadFormState = {
  fullName: "",
  email: "",
  company: "",
  monthlyAdSpend: "",
  primaryGoal: "",
};

const spendOptions = [
  "< $10k",
  "$10k - $25k",
  "$25k - $50k",
  "$50k - $100k",
  "$100k+",
];

export function LeadForm() {
  const [form, setForm] = useState<LeadFormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const updateField = (key: keyof LeadFormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        throw new Error(errorBody?.message ?? "Something went wrong.");
      }

      setStatus("success");
      setMessage("Thanks! We'll be in touch within one business day.");
      setForm(initialState);
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Unable to submit right now.",
      );
    }
  };

  return (
    <div className="w-full rounded-[28px] bg-[color:var(--color-surface)] p-8 shadow-[var(--shadow-elevated)] ring-1 ring-[color:var(--color-border)]">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--color-primary)]">
            Get Your Audit
          </p>
          <h3 className="mt-1 text-2xl font-semibold text-[color:var(--color-foreground)]">
            Free Growth Diagnostic
          </h3>
        </div>
        <span className="rounded-full bg-[color:var(--color-background)] px-3 py-1 text-xs font-medium text-[color:var(--color-muted)]">
          24h turnaround
        </span>
      </div>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm font-medium text-[color:var(--color-foreground)]">
            Full name
            <input
              required
              value={form.fullName}
              onChange={(event) => updateField("fullName", event.target.value)}
              placeholder="Jordan Smith"
              className="h-11 rounded-xl border border-[color:var(--color-border)] bg-white px-3 text-base font-normal text-[color:var(--color-foreground)] outline-none transition focus:border-[color:var(--color-primary)] focus:ring-2 focus:ring-[color:var(--color-primary)]/20"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-[color:var(--color-foreground)]">
            Work email
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder="you@company.com"
              className="h-11 rounded-xl border border-[color:var(--color-border)] bg-white px-3 text-base font-normal text-[color:var(--color-foreground)] outline-none transition focus:border-[color:var(--color-primary)] focus:ring-2 focus:ring-[color:var(--color-primary)]/20"
            />
          </label>
        </div>
        <label className="flex flex-col gap-1 text-sm font-medium text-[color:var(--color-foreground)]">
          Company / Brand
          <input
            required
            value={form.company}
            onChange={(event) => updateField("company", event.target.value)}
            placeholder="Acme Co."
            className="h-11 rounded-xl border border-[color:var(--color-border)] bg-white px-3 text-base font-normal text-[color:var(--color-foreground)] outline-none transition focus:border-[color:var(--color-primary)] focus:ring-2 focus:ring-[color:var(--color-primary)]/20"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-[color:var(--color-foreground)]">
          Monthly ad spend
          <select
            required
            value={form.monthlyAdSpend}
            onChange={(event) =>
              updateField("monthlyAdSpend", event.target.value)
            }
            className="h-11 rounded-xl border border-[color:var(--color-border)] bg-white px-3 text-base font-normal text-[color:var(--color-foreground)] outline-none transition focus:border-[color:var(--color-primary)] focus:ring-2 focus:ring-[color:var(--color-primary)]/20"
          >
            <option value="" disabled>
              Select range
            </option>
            {spendOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium text-[color:var(--color-foreground)]">
          Biggest growth goal
          <textarea
            required
            value={form.primaryGoal}
            onChange={(event) => updateField("primaryGoal", event.target.value)}
            placeholder="E.g. Scale paid social CAC under $45 while increasing attributed revenue by 30%."
            rows={4}
            className="rounded-xl border border-[color:var(--color-border)] bg-white px-3 py-2 text-base font-normal text-[color:var(--color-foreground)] outline-none transition focus:border-[color:var(--color-primary)] focus:ring-2 focus:ring-[color:var(--color-primary)]/20"
          />
        </label>
        <button
          type="submit"
          disabled={status === "loading"}
          className="flex h-12 w-full items-center justify-center rounded-2xl bg-[color:var(--color-primary)] text-base font-semibold text-white transition hover:bg-[color:var(--color-primary-dark)] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "loading" ? "Submitting..." : "Request My Audit"}
        </button>
      </form>
      {status !== "idle" && (
        <p
          className={`mt-4 text-sm font-medium ${
            status === "success"
              ? "text-[color:var(--color-success)]"
              : "text-[color:var(--color-accent)]"
          }`}
        >
          {message}
        </p>
      )}
      <p className="mt-5 text-xs leading-5 text-[color:var(--color-muted)]">
        Zero spam. We dive into your funnel, analyze performance gaps, and come
        back with an actionable revenue plan—no obligation.
      </p>
    </div>
  );
}
