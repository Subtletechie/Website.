"use client";

import { useState, FormEvent } from "react";
import { Mail, CheckCircle } from "lucide-react";

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-blue-600/20 bg-blue-600/5 p-4">
        <CheckCircle className="h-5 w-5 shrink-0 text-blue-600" />
        <p className="text-sm text-navy-950 dark:text-slate-200">
          You&apos;re subscribed! Check your inbox for a confirmation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <div className="relative flex-1">
        <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-600/50 dark:text-slate-400/50" />
        <input
          type="email"
          required
          placeholder="your@email.com"
          className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-navy-950 placeholder:text-navy-600/50 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-navy-700 dark:bg-navy-800 dark:text-white dark:placeholder:text-slate-400/50"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "..." : "Subscribe"}
      </button>
    </form>
  );
}
