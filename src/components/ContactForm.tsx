"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle } from "lucide-react";

interface ContactFormProps {
  variant?: "full" | "compact";
}

export function ContactForm({ variant = "full" }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission - replace with actual endpoint
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-blue-600/20 bg-blue-600/5 p-8 text-center">
        <CheckCircle className="h-12 w-12 text-blue-600" />
        <h3 className="text-xl font-semibold text-navy-950 dark:text-white">
          Message Sent!
        </h3>
        <p className="text-navy-600 dark:text-slate-400">
          Thank you for reaching out. I&apos;ll get back to you within 24-48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {variant === "full" && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-medium text-navy-950 dark:text-slate-200"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-navy-950 placeholder:text-navy-600/50 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-navy-700 dark:bg-navy-800 dark:text-white dark:placeholder:text-slate-400/50"
              placeholder="Your name"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-navy-950 dark:text-slate-200"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-navy-950 placeholder:text-navy-600/50 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-navy-700 dark:bg-navy-800 dark:text-white dark:placeholder:text-slate-400/50"
              placeholder="you@company.com"
            />
          </div>
        </div>
      )}

      {variant === "compact" && (
        <>
          <div>
            <label
              htmlFor="compact-name"
              className="mb-1.5 block text-sm font-medium text-navy-950 dark:text-slate-200"
            >
              Name
            </label>
            <input
              type="text"
              id="compact-name"
              name="name"
              required
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-navy-950 placeholder:text-navy-600/50 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-navy-700 dark:bg-navy-800 dark:text-white dark:placeholder:text-slate-400/50"
              placeholder="Your name"
            />
          </div>
          <div>
            <label
              htmlFor="compact-email"
              className="mb-1.5 block text-sm font-medium text-navy-950 dark:text-slate-200"
            >
              Email
            </label>
            <input
              type="email"
              id="compact-email"
              name="email"
              required
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-navy-950 placeholder:text-navy-600/50 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-navy-700 dark:bg-navy-800 dark:text-white dark:placeholder:text-slate-400/50"
              placeholder="you@company.com"
            />
          </div>
        </>
      )}

      {variant === "full" && (
        <>
          <div>
            <label
              htmlFor="company"
              className="mb-1.5 block text-sm font-medium text-navy-950 dark:text-slate-200"
            >
              Company
            </label>
            <input
              type="text"
              id="company"
              name="company"
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-navy-950 placeholder:text-navy-600/50 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-navy-700 dark:bg-navy-800 dark:text-white dark:placeholder:text-slate-400/50"
              placeholder="Company name (optional)"
            />
          </div>
          <div>
            <label
              htmlFor="service"
              className="mb-1.5 block text-sm font-medium text-navy-950 dark:text-slate-200"
            >
              Service Interest
            </label>
            <select
              id="service"
              name="service"
              className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-navy-950 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-navy-700 dark:bg-navy-800 dark:text-white"
            >
              <option value="">Select a service</option>
              <option value="cloud-assessment">Cloud Security Assessment</option>
              <option value="rbac-iam">RBAC & IAM Design</option>
              <option value="architecture-review">Security Architecture Review</option>
              <option value="ai-security">AI Security Advisory</option>
              <option value="ai-governance">AI Governance</option>
              <option value="mentorship">1-on-1 Mentorship</option>
              <option value="training">Workshops & Training</option>
              <option value="other">Other</option>
            </select>
          </div>
        </>
      )}

      <div>
        <label
          htmlFor={variant === "full" ? "message" : "compact-message"}
          className="mb-1.5 block text-sm font-medium text-navy-950 dark:text-slate-200"
        >
          Message
        </label>
        <textarea
          id={variant === "full" ? "message" : "compact-message"}
          name="message"
          required
          rows={variant === "full" ? 5 : 3}
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-navy-950 placeholder:text-navy-600/50 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-navy-700 dark:bg-navy-800 dark:text-white dark:placeholder:text-slate-400/50"
          placeholder="Tell me about your project or goals..."
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50 sm:w-auto"
      >
        {loading ? (
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
