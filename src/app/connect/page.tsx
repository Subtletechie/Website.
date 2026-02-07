import type { Metadata } from "next";
import {
  MessageCircle,
  Twitter,
  Linkedin,
  Github,
  Mail,
  ArrowUpRight,
  Users,
  Zap,
  Briefcase,
  Code,
  Newspaper,
} from "lucide-react";
import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "Connect",
  description:
    "Join the SubtleTech community. Find me on Discord, Twitter/X, LinkedIn, GitHub, and subscribe to the newsletter for weekly cloud security insights.",
};

const platforms = [
  {
    name: "Discord",
    icon: MessageCircle,
    description: "Daily cloud security discussions and peer support",
    detail:
      "Join our growing community of cloud security engineers, share knowledge, get help with challenges, and connect with peers on similar journeys.",
    members: "2,000+",
    membersLabel: "members",
    href: "https://discord.com",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    name: "Twitter / X",
    icon: Twitter,
    description: "Quick insights and hot takes on cloud and AI security",
    detail:
      "Daily threads on cloud security tips, industry news commentary, and bite-sized lessons from real-world engagements.",
    members: "5,000+",
    membersLabel: "followers",
    href: "https://twitter.com",
    color: "from-sky-500 to-sky-600",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    description: "Professional insights and career content",
    detail:
      "Longer-form posts on cloud security strategy, career advice, industry trends, and professional development content.",
    members: "8,000+",
    membersLabel: "followers",
    href: "https://linkedin.com",
    color: "from-blue-600 to-blue-700",
  },
  {
    name: "GitHub",
    icon: Github,
    description: "Open source tools and code samples",
    detail:
      "Terraform modules, security automation scripts, policy-as-code examples, and cloud security reference architectures.",
    members: "30+",
    membersLabel: "repositories",
    href: "https://github.com",
    color: "from-gray-700 to-gray-800",
  },
];

const contentTypes = [
  {
    icon: Zap,
    title: "Quick Tips",
    description: "Bite-sized cloud security tips on Twitter/X",
    platform: "Twitter/X",
  },
  {
    icon: Briefcase,
    title: "Career Content",
    description: "Professional growth and career advice on LinkedIn",
    platform: "LinkedIn",
  },
  {
    icon: Users,
    title: "Community Q&A",
    description: "Live discussions and peer support on Discord",
    platform: "Discord",
  },
  {
    icon: Code,
    title: "Code & Tools",
    description: "Open source security tools on GitHub",
    platform: "GitHub",
  },
  {
    icon: Newspaper,
    title: "Deep Dives",
    description: "Weekly in-depth analysis via Newsletter",
    platform: "Newsletter",
  },
];

export default function ConnectPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-grid-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-transparent dark:from-blue-600/10" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-heading text-4xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-5xl">
              Connect & <span className="gradient-text">Community</span>
            </h1>
            <p className="mt-4 text-lg text-navy-600 dark:text-slate-400">
              Join the conversation across platforms. Whether you prefer quick
              tips, deep dives, or community discussion — there&apos;s a place
              for you.
            </p>
          </div>
        </div>
      </section>

      {/* Platform Cards */}
      <section className="bg-white py-20 dark:bg-navy-900 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {platforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card-glow group rounded-2xl border border-slate-200/50 bg-slate-50 p-8 transition-all hover:-translate-y-1 dark:border-navy-700/50 dark:bg-navy-800/50"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`rounded-xl bg-gradient-to-br ${platform.color} p-3 text-white`}
                    >
                      <platform.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-navy-950 dark:text-white">
                        {platform.name}
                      </h3>
                      <p className="text-sm text-navy-600 dark:text-slate-400">
                        {platform.members} {platform.membersLabel}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-navy-600/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-slate-400/50" />
                </div>

                <p className="mt-4 font-medium text-navy-950 dark:text-white">
                  {platform.description}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-navy-600 dark:text-slate-400">
                  {platform.detail}
                </p>

                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-blue-600 transition-colors group-hover:text-blue-500 dark:text-blue-400">
                  Follow on {platform.name}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* What I Share Where */}
      <section className="bg-white py-20 dark:bg-navy-950 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
              What I Share Where
            </h2>
            <p className="mt-4 text-lg text-navy-600 dark:text-slate-400">
              Different content for different platforms — find what fits your
              learning style.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {contentTypes.map((type) => (
              <div
                key={type.title}
                className="rounded-xl border border-slate-200/50 bg-slate-50 p-5 text-center dark:border-navy-700/50 dark:bg-navy-800/50"
              >
                <type.icon className="mx-auto mb-3 h-6 w-6 text-blue-600 dark:text-blue-400" />
                <h3 className="text-sm font-semibold text-navy-950 dark:text-white">
                  {type.title}
                </h3>
                <p className="mt-1 text-xs text-navy-600 dark:text-slate-400">
                  {type.description}
                </p>
                <span className="mt-2 inline-block rounded-full bg-blue-600/10 px-2 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-400/10 dark:text-blue-400">
                  {type.platform}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <Mail className="mx-auto mb-6 h-10 w-10 text-blue-400" />
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            The SubtleTech Newsletter
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Weekly deep dives on cloud security, AI security, and career
            growth — delivered straight to your inbox every Tuesday.
          </p>

          <div className="mt-8 space-y-4">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                Actionable insights
              </li>
              <li className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                No spam, ever
              </li>
              <li className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                Unsubscribe anytime
              </li>
            </ul>

            <div className="mx-auto max-w-md">
              <NewsletterForm />
            </div>

            <p className="text-xs text-slate-400/70">
              By subscribing, you agree to receive weekly emails from SubtleTech.
              Your email will never be shared with third parties.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
