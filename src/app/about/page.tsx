import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  Cloud,
  Brain,
  KeyRound,
  Terminal,
  Award,
  Heart,
  ArrowRight,
  Linkedin,
  Twitter,
  Github,
  MessageCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Cloud security engineer, consultant, and educator. Helping organizations secure cloud and AI environments while empowering the next generation of security engineers.",
};

const expertise = [
  { icon: Cloud, label: "Multi-Cloud Security (Azure, AWS, GCP)" },
  { icon: KeyRound, label: "RBAC & IAM Design" },
  { icon: Brain, label: "AI Security (Emerging Focus)" },
  { icon: Shield, label: "Security Architecture" },
  { icon: Terminal, label: "Policy as Code / IaC" },
];

const certifications = [
  { name: "Azure Security Engineer Associate", issuer: "Microsoft" },
  { name: "AWS Certified Security - Specialty", issuer: "Amazon" },
  { name: "Professional Cloud Security Engineer", issuer: "Google" },
  { name: "CISSP", issuer: "ISC²" },
  { name: "CompTIA Security+", issuer: "CompTIA" },
];

const socialLinks = [
  { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
  { href: "https://twitter.com", icon: Twitter, label: "Twitter/X" },
  { href: "https://github.com", icon: Github, label: "GitHub" },
  { href: "https://discord.com", icon: MessageCircle, label: "Discord" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-grid-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-transparent dark:from-blue-600/10" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Photo placeholder */}
            <div className="flex justify-center lg:order-2">
              <div className="relative">
                <div className="flex h-72 w-72 items-center justify-center rounded-2xl border-4 border-blue-600/20 bg-gradient-to-br from-navy-800 to-navy-900 dark:from-navy-700 dark:to-navy-800 sm:h-80 sm:w-80">
                  <Shield className="h-24 w-24 text-blue-400/30" />
                </div>
                <div className="absolute -bottom-3 -right-3 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-lg">
                  Cloud Security Engineer
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="lg:order-1">
              <h1 className="font-heading text-4xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-5xl">
                About <span className="gradient-text">SubtleTech</span>
              </h1>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-navy-600 dark:text-slate-400">
                <p>
                  I&apos;m a cloud security engineer who believes that great
                  security enables innovation rather than blocking it. My work
                  sits at the intersection of cloud infrastructure, security
                  engineering, and education.
                </p>
                <p>
                  After years of building and securing cloud environments across
                  Azure, AWS, and GCP, I started SubtleTech to help
                  organizations implement practical, risk-focused security — and
                  to mentor the next generation of security engineers.
                </p>
                <p>
                  Today, I split my time between consulting for organizations
                  navigating complex multi-cloud security challenges and
                  mentoring engineers who want to build careers in cloud and AI
                  security.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="bg-white py-20 dark:bg-navy-900 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
            Areas of Expertise
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-navy-600 dark:text-slate-400">
            Deep specialization in cloud security with a growing focus on
            securing AI systems.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-xl border border-slate-200/50 bg-slate-50 p-5 dark:border-navy-700/50 dark:bg-navy-800/50"
              >
                <div className="shrink-0 rounded-lg bg-blue-600/10 p-2.5 dark:bg-blue-400/10">
                  <item.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="font-medium text-navy-950 dark:text-white">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-white py-20 dark:bg-navy-950 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
            Certifications
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-navy-600 dark:text-slate-400">
            Validated expertise across major cloud platforms and security
            frameworks.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex items-start gap-3 rounded-xl border border-slate-200/50 bg-slate-50 p-5 dark:border-navy-700/50 dark:bg-navy-800/50"
              >
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
                <div>
                  <div className="font-medium text-navy-950 dark:text-white">
                    {cert.name}
                  </div>
                  <div className="text-sm text-navy-600 dark:text-slate-400">
                    {cert.issuer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why I Do This */}
      <section className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Heart className="mx-auto mb-6 h-10 w-10 text-blue-400" />
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            Why I Do This Work
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-300">
            <p>
              I believe security should be a career that&apos;s accessible to
              anyone willing to put in the work. Too many talented engineers
              struggle to break into security because the path isn&apos;t clear
              and the gatekeeping is real.
            </p>
            <p>
              On the consulting side, I&apos;ve seen too many organizations
              treat security as an afterthought — bolting it on after the fact
              instead of building it in from the start. I help teams shift left
              and build security that actually works in practice, not just in
              audit reports.
            </p>
            <p>
              SubtleTech exists to bridge both gaps: helping organizations build
              practical, effective security and helping engineers build the
              careers they deserve.
            </p>
          </div>
        </div>
      </section>

      {/* Connect */}
      <section className="bg-white py-20 dark:bg-navy-950 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
              Let&apos;s Connect
            </h2>
            <p className="mt-4 text-lg text-navy-600 dark:text-slate-400">
              Find me on these platforms or reach out directly.
            </p>

            <div className="mt-8 flex justify-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-navy-700 transition-colors hover:border-blue-600/30 hover:text-blue-600 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-300 dark:hover:border-blue-400/30 dark:hover:text-blue-400"
                >
                  <social.icon className="h-4 w-4" />
                  {social.label}
                </a>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/consulting#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-blue-700"
              >
                Work With Me
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
