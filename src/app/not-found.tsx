import Link from "next/link";
import { Shield, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-white dark:bg-navy-950">
      <div className="px-4 text-center sm:px-6">
        <Shield className="mx-auto mb-6 h-16 w-16 text-blue-600/30 dark:text-blue-400/30" />
        <h1 className="font-heading text-6xl font-bold text-navy-950 dark:text-white">
          404
        </h1>
        <p className="mt-4 text-lg text-navy-600 dark:text-slate-400">
          This page doesn&apos;t exist — but your security posture should.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-blue-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
