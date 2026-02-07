import Link from "next/link";
import {
  ShieldCheck,
  Brain,
  GraduationCap,
  ArrowRight,
  Cloud,
  Lock,
  Users,
  BookOpen,
  Award,
  ChevronRight,
} from "lucide-react";
import { blogPosts } from "@/lib/blog-data";

const services = [
  {
    icon: ShieldCheck,
    title: "Cloud Security",
    description:
      "Multi-cloud security assessments, RBAC design, architecture reviews across Azure, AWS, and GCP.",
    cta: "Learn More",
    href: "/consulting",
  },
  {
    icon: Brain,
    title: "AI Security",
    description:
      "Emerging AI security advisory, model security, and responsible AI implementation.",
    cta: "Explore Services",
    href: "/consulting#ai-security",
  },
  {
    icon: GraduationCap,
    title: "Education & Mentorship",
    description:
      "1-on-1 mentorship, workshops, and training programs for cloud and AI security.",
    cta: "Start Learning",
    href: "/education",
  },
];

const stats = [
  { value: "500+", label: "Hours of Mentorship" },
  { value: "50+", label: "Companies Helped" },
  { value: "2,000+", label: "Community Members" },
];

const certifications = [
  "Azure Security Engineer",
  "AWS Security Specialty",
  "GCP Professional Cloud Security",
  "CISSP",
  "CompTIA Security+",
];

export default function Home() {
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-grid-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-transparent dark:from-blue-600/10" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8 lg:pb-36 lg:pt-36">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-600/20 bg-blue-600/5 px-4 py-1.5 text-sm font-medium text-blue-600 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-400">
              <Cloud className="h-4 w-4" />
              Cloud Security Consulting & Education
            </div>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-5xl lg:text-6xl">
              Cloud Security Engineer
              <br />
              <span className="gradient-text">Consultant & Educator</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-navy-600 dark:text-slate-400 sm:text-xl">
              Helping organizations secure cloud and AI environments while
              empowering engineers to build cutting-edge security expertise.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/consulting"
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-blue-700"
              >
                Consulting Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/education"
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-3 text-base font-medium text-navy-950 transition-colors hover:bg-slate-50 dark:border-navy-700 dark:bg-navy-800 dark:text-white dark:hover:bg-navy-700"
              >
                Learn With Me
                <BookOpen className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Professional photo placeholder */}
          <div className="mx-auto mt-16 flex max-w-xs items-center justify-center">
            <div className="flex h-48 w-48 items-center justify-center rounded-full border-4 border-blue-600/20 bg-gradient-to-br from-navy-800 to-navy-900 dark:from-navy-700 dark:to-navy-800">
              <Lock className="h-16 w-16 text-blue-400/50" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-white py-20 dark:bg-navy-900 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
              How I Can Help
            </h2>
            <p className="mt-4 text-lg text-navy-600 dark:text-slate-400">
              From securing enterprise cloud environments to mentoring the next
              generation of security engineers.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="card-glow group rounded-2xl border border-slate-200/50 bg-slate-50 p-8 transition-all hover:-translate-y-1 dark:border-navy-700/50 dark:bg-navy-800/50"
              >
                <div className="mb-5 inline-flex rounded-xl bg-blue-600/10 p-3 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-navy-950 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-3 leading-relaxed text-navy-600 dark:text-slate-400">
                  {service.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-blue-600 transition-colors group-hover:text-blue-500 dark:text-blue-400">
                  {service.cta}
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Stats Section */}
      <section className="border-y border-slate-200/10 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 py-16 dark:border-navy-800/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Stats */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-white sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="mt-12 text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-400">
              Industry Certifications
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {certifications.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1.5 rounded-full border border-navy-700 bg-navy-800/50 px-4 py-1.5 text-sm text-slate-300"
                >
                  <Award className="h-3.5 w-3.5 text-blue-400" />
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Trusted By */}
          <div className="mt-12 text-center">
            <p className="mb-6 text-sm font-medium uppercase tracking-wider text-slate-400">
              Trusted by engineers at
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8">
              {["Enterprise Co.", "TechStartup", "FinanceOrg", "HealthTech", "GovSec"].map(
                (company) => (
                  <div
                    key={company}
                    className="rounded-lg border border-navy-700/50 bg-navy-800/30 px-6 py-3 text-sm font-medium text-slate-400"
                  >
                    {company}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Blog Posts */}
      <section className="bg-white py-20 dark:bg-navy-950 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
                Recent Insights
              </h2>
              <p className="mt-4 text-lg text-navy-600 dark:text-slate-400">
                Thoughts on cloud security, AI, and building security careers.
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden items-center gap-1 text-sm font-medium text-blue-600 transition-colors hover:text-blue-500 dark:text-blue-400 sm:flex"
            >
              View All Posts
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="card-glow group rounded-2xl border border-slate-200/50 bg-slate-50 p-6 transition-all hover:-translate-y-1 dark:border-navy-700/50 dark:bg-navy-800/50"
              >
                {/* Image placeholder */}
                <div className="mb-4 flex h-40 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/10 to-blue-400/5 dark:from-blue-600/20 dark:to-blue-400/10">
                  <BookOpen className="h-8 w-8 text-blue-600/30 dark:text-blue-400/30" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-blue-600/10 px-2.5 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-400/10 dark:text-blue-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-navy-950 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-navy-600 dark:text-slate-400">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-navy-600/70 dark:text-slate-400/70">
                  <span>{new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400"
            >
              Read More Insights
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            Ready to Secure Your Cloud Environment?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
            Whether you need a security assessment, architecture review, or want
            to build your team&apos;s cloud security skills — let&apos;s talk.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/consulting#contact"
              className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-medium text-blue-600 transition-colors hover:bg-blue-50"
            >
              <Users className="h-4 w-4" />
              Schedule a Consultation
            </Link>
            <Link
              href="/education"
              className="flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-white/10"
            >
              Explore Training Programs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
