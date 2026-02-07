import type { Metadata } from "next";
import Link from "next/link";
import {
  GraduationCap,
  Users,
  BookOpen,
  Video,
  Calendar,
  MessageCircle,
  Github,
  ArrowRight,
  CheckCircle,
  Clock,
  Star,
  Target,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Education & Mentorship",
  description:
    "Level up your cloud & AI security skills with expert mentorship and training programs. 1-on-1 mentorship, workshops, and community resources.",
};

const workshopTopics = [
  {
    title: "Cloud Security Fundamentals",
    description: "Security essentials across Azure, AWS, and GCP",
    tags: ["Azure", "AWS", "GCP"],
  },
  {
    title: "RBAC & IAM Across Platforms",
    description: "Designing unified identity and access management",
    tags: ["RBAC", "IAM", "Multi-Cloud"],
  },
  {
    title: "Policy as Code",
    description: "Automating security guardrails with Terraform and OPA",
    tags: ["Terraform", "OPA", "Automation"],
  },
  {
    title: "AI Security Fundamentals",
    description: "Securing AI/ML systems in production environments",
    tags: ["AI Security", "ML", "LLM"],
  },
  {
    title: "Secure Cloud Architecture",
    description: "Designing security-first cloud landing zones",
    tags: ["Architecture", "Landing Zones"],
  },
  {
    title: "Cloud Security Career Path",
    description: "Breaking into and growing in cloud security",
    tags: ["Career", "Growth"],
  },
];

const testimonials = [
  {
    quote:
      "The mentorship completely changed my career trajectory. Within 6 months I went from a sysadmin role to a cloud security engineer position. The practical, hands-on approach made all the difference.",
    name: "Alex R.",
    role: "Cloud Security Engineer",
    company: "Series B Startup",
  },
  {
    quote:
      "The RBAC workshop was exactly what our team needed. We went from a mess of over-permissioned roles to a clean, documented IAM strategy. Clear, practical, and immediately actionable.",
    name: "Jordan M.",
    role: "DevOps Lead",
    company: "FinTech Company",
  },
  {
    quote:
      "I was skeptical about another 'security training' but this was different. Real-world scenarios, actual cloud environments, and honest feedback. Best investment I've made in my professional development.",
    name: "Sam K.",
    role: "Software Engineer → Security",
    company: "Healthcare Tech",
  },
  {
    quote:
      "The AI security advisory helped us build a governance framework before it became a compliance requirement. Proactive, thoughtful, and deeply technical.",
    name: "Morgan L.",
    role: "VP of Engineering",
    company: "AI Startup",
  },
];

const upcomingSessions = [
  {
    title: "Cloud Security Fundamentals Workshop",
    date: "March 15, 2026",
    format: "Virtual, Live",
    duration: "4 hours",
    spots: "12 spots remaining",
  },
  {
    title: "RBAC Design Masterclass",
    date: "March 29, 2026",
    format: "Virtual, Live",
    duration: "3 hours",
    spots: "8 spots remaining",
  },
  {
    title: "AI Security for Cloud Engineers",
    date: "April 12, 2026",
    format: "Virtual, Live",
    duration: "4 hours",
    spots: "15 spots remaining",
  },
];

export default function EducationPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-grid-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-transparent dark:from-blue-600/10" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-600/20 bg-blue-600/5 px-4 py-1.5 text-sm font-medium text-blue-600 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-400">
              <GraduationCap className="h-4 w-4" />
              Education & Training
            </div>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-5xl">
              Level Up Your Cloud &<br />
              <span className="gradient-text">AI Security Skills</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-navy-600 dark:text-slate-400">
              Expert mentorship and training from someone building security in
              production environments every day.
            </p>
          </div>
        </div>
      </section>

      {/* 1-on-1 Mentorship */}
      <section className="bg-white py-20 dark:bg-navy-900 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-600/10 px-3 py-1 text-xs font-medium text-blue-600 dark:bg-blue-400/10 dark:text-blue-400">
                <Users className="h-3.5 w-3.5" />
                Most Popular
              </div>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
                1-on-1 Mentorship
              </h2>
              <p className="mt-4 text-lg text-navy-600 dark:text-slate-400">
                Personalized guidance to accelerate your cloud security career.
                Whether you&apos;re breaking in or leveling up, get tailored
                support from someone who&apos;s been there.
              </p>

              <div className="mt-8 space-y-6">
                <div>
                  <h3 className="mb-3 text-lg font-semibold text-navy-950 dark:text-white">
                    What&apos;s Included
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Bi-weekly 1-hour video sessions",
                      "Personalized learning roadmap",
                      "Resume and interview preparation",
                      "Hands-on lab guidance and code review",
                      "Async support via Discord/Slack",
                      "Certification study planning",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-navy-600 dark:text-slate-400"
                      >
                        <CheckCircle className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-3 text-lg font-semibold text-navy-950 dark:text-white">
                    Who It&apos;s For
                  </h3>
                  <ul className="space-y-2">
                    {[
                      "Career switchers moving into cloud security",
                      "Junior engineers looking to specialize in security",
                      "Cloud professionals expanding to security",
                      "DevOps engineers adding security expertise",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-navy-600 dark:text-slate-400"
                      >
                        <Target className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="#enroll"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-blue-700"
                >
                  Apply for Mentorship
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <p className="mt-3 text-sm text-navy-600 dark:text-slate-400">
                  Limited spots available. Contact for pricing details.
                </p>
              </div>
            </div>

            {/* Visual card */}
            <div className="flex items-center justify-center">
              <div className="w-full max-w-md rounded-2xl border border-slate-200/50 bg-slate-50 p-8 dark:border-navy-700/50 dark:bg-navy-800/50">
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-full bg-blue-600/10 p-3 dark:bg-blue-400/10">
                    <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-950 dark:text-white">
                      Mentorship Program
                    </h3>
                    <p className="text-sm text-navy-600 dark:text-slate-400">
                      3-6 month engagement
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between rounded-lg bg-white p-3 dark:bg-navy-800">
                    <div className="flex items-center gap-2 text-sm text-navy-600 dark:text-slate-400">
                      <Clock className="h-4 w-4" />
                      Sessions
                    </div>
                    <span className="text-sm font-medium text-navy-950 dark:text-white">
                      Bi-weekly, 1hr
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white p-3 dark:bg-navy-800">
                    <div className="flex items-center gap-2 text-sm text-navy-600 dark:text-slate-400">
                      <Video className="h-4 w-4" />
                      Format
                    </div>
                    <span className="text-sm font-medium text-navy-950 dark:text-white">
                      Virtual (Zoom)
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white p-3 dark:bg-navy-800">
                    <div className="flex items-center gap-2 text-sm text-navy-600 dark:text-slate-400">
                      <MessageCircle className="h-4 w-4" />
                      Support
                    </div>
                    <span className="text-sm font-medium text-navy-950 dark:text-white">
                      Async messaging
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white p-3 dark:bg-navy-800">
                    <div className="flex items-center gap-2 text-sm text-navy-600 dark:text-slate-400">
                      <Star className="h-4 w-4" />
                      Rating
                    </div>
                    <span className="text-sm font-medium text-navy-950 dark:text-white">
                      5.0 from mentees
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workshops & Training */}
      <section
        id="workshops"
        className="bg-white py-20 dark:bg-navy-950 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
            Workshops & Training
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-navy-600 dark:text-slate-400">
            Focused, hands-on training sessions for teams and individuals.
            Virtual, recorded, and available on-demand.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workshopTopics.map((topic) => (
              <div
                key={topic.title}
                className="card-glow rounded-2xl border border-slate-200/50 bg-slate-50 p-6 dark:border-navy-700/50 dark:bg-navy-800/50"
              >
                <h3 className="text-lg font-semibold text-navy-950 dark:text-white">
                  {topic.title}
                </h3>
                <p className="mt-2 text-sm text-navy-600 dark:text-slate-400">
                  {topic.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {topic.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-blue-600/10 px-2.5 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-400/10 dark:text-blue-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Upcoming Sessions */}
          <div className="mt-16">
            <h3 className="mb-8 text-xl font-semibold text-navy-950 dark:text-white">
              Upcoming Sessions
            </h3>
            <div className="space-y-4">
              {upcomingSessions.map((session) => (
                <div
                  key={session.title}
                  className="flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200/50 bg-slate-50 p-6 dark:border-navy-700/50 dark:bg-navy-800/50 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 rounded-lg bg-blue-600/10 p-2 dark:bg-blue-400/10">
                      <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy-950 dark:text-white">
                        {session.title}
                      </h4>
                      <div className="mt-1 flex flex-wrap gap-3 text-sm text-navy-600 dark:text-slate-400">
                        <span>{session.date}</span>
                        <span>·</span>
                        <span>{session.format}</span>
                        <span>·</span>
                        <span>{session.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-blue-600 dark:text-blue-400">
                      {session.spots}
                    </span>
                    <button className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
                      Register
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Free Resources */}
      <section className="bg-white py-20 dark:bg-navy-900 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
            Free Resources
          </h2>
          <p className="mt-4 text-lg text-navy-600 dark:text-slate-400">
            Start learning today with free content and community support.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <Link
              href="/blog"
              className="card-glow group rounded-2xl border border-slate-200/50 bg-slate-50 p-8 transition-all hover:-translate-y-1 dark:border-navy-700/50 dark:bg-navy-800/50"
            >
              <BookOpen className="mb-4 h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-semibold text-navy-950 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                Blog & Articles
              </h3>
              <p className="mt-2 text-sm text-navy-600 dark:text-slate-400">
                Deep dives into cloud security topics, tutorials, and career
                advice.
              </p>
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="card-glow group rounded-2xl border border-slate-200/50 bg-slate-50 p-8 transition-all hover:-translate-y-1 dark:border-navy-700/50 dark:bg-navy-800/50"
            >
              <Github className="mb-4 h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-semibold text-navy-950 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                GitHub Resources
              </h3>
              <p className="mt-2 text-sm text-navy-600 dark:text-slate-400">
                Open source tools, Terraform modules, and security code samples.
              </p>
            </a>
            <a
              href="https://discord.com"
              target="_blank"
              rel="noopener noreferrer"
              className="card-glow group rounded-2xl border border-slate-200/50 bg-slate-50 p-8 transition-all hover:-translate-y-1 dark:border-navy-700/50 dark:bg-navy-800/50"
            >
              <MessageCircle className="mb-4 h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-semibold text-navy-950 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                Community Discord
              </h3>
              <p className="mt-2 text-sm text-navy-600 dark:text-slate-400">
                Join 2,000+ engineers discussing cloud security, sharing
                resources, and supporting each other.
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20 dark:bg-navy-950 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
              What People Say
            </h2>
            <p className="mt-4 text-lg text-navy-600 dark:text-slate-400">
              From mentees, workshop attendees, and consulting clients.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="rounded-2xl border border-slate-200/50 bg-slate-50 p-8 dark:border-navy-700/50 dark:bg-navy-800/50"
              >
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-blue-600 text-blue-600 dark:fill-blue-400 dark:text-blue-400"
                    />
                  ))}
                </div>
                <p className="leading-relaxed text-navy-600 dark:text-slate-300">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600/10 text-sm font-medium text-blue-600 dark:bg-blue-400/10 dark:text-blue-400">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-navy-950 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-navy-600 dark:text-slate-400">
                      {testimonial.role} · {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Enrollment */}
      <section id="enroll" className="bg-white py-20 dark:bg-navy-900 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
                Start Your
                <br />
                <span className="gradient-text">Learning Journey</span>
              </h2>
              <p className="mt-4 text-lg text-navy-600 dark:text-slate-400">
                Whether you&apos;re looking for 1-on-1 mentorship, team
                training, or workshop enrollment — let&apos;s find the right
                program for you.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "Personalized learning paths",
                  "Hands-on, practical approach",
                  "Real-world cloud environments",
                  "Ongoing community support",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-navy-600 dark:text-slate-400"
                  >
                    <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200/50 bg-slate-50 p-8 dark:border-navy-700/50 dark:bg-navy-800/50">
              <ContactForm variant="compact" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
