import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Cloud,
  KeyRound,
  Search,
  Brain,
  FileCheck,
  HeartHandshake,
  ArrowRight,
  CheckCircle,
  Target,
  Zap,
  Shield,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Cloud & AI Security Consulting",
  description:
    "Reduce organizational risk and optimize security operations across cloud and AI environments. Multi-cloud security assessments, RBAC design, AI security advisory.",
};

const cloudServices = [
  {
    icon: Search,
    title: "Multi-Cloud Security Assessments",
    description:
      "Comprehensive security posture reviews across Azure, AWS, and GCP environments.",
    includes: [
      "Configuration and posture assessment",
      "Identity and access review",
      "Network security analysis",
      "Data protection evaluation",
      "Compliance gap analysis",
    ],
    deliverables: [
      "Detailed findings report with severity ratings",
      "Prioritized remediation roadmap",
      "Executive summary presentation",
    ],
    timeline: "2-4 weeks depending on environment size",
  },
  {
    icon: KeyRound,
    title: "RBAC & IAM Design",
    description:
      "Custom role creation and least privilege architecture across cloud platforms.",
    includes: [
      "Current state IAM audit",
      "Role taxonomy design",
      "Custom role creation",
      "Policy as code implementation",
      "Privileged access management strategy",
    ],
    deliverables: [
      "Role hierarchy documentation",
      "Terraform/IaC role modules",
      "IAM governance playbook",
    ],
    timeline: "3-6 weeks for full implementation",
  },
  {
    icon: ShieldCheck,
    title: "Security Architecture Review",
    description:
      "Guardrail design and compliance framework alignment for cloud environments.",
    includes: [
      "Architecture threat modeling",
      "Guardrail and policy design",
      "Discovery environment security setup",
      "Landing zone security review",
      "Compliance framework mapping",
    ],
    deliverables: [
      "Architecture security review document",
      "Policy-as-code guardrails",
      "Reference architecture diagrams",
    ],
    timeline: "2-4 weeks for review and design",
  },
];

const aiServices = [
  {
    icon: Brain,
    title: "AI/ML Security Advisory",
    description:
      "Security assessments for AI/ML systems in production environments.",
    items: [
      "Model security assessments",
      "Data pipeline security review",
      "Responsible AI implementation guidance",
      "LLM security considerations",
      "AI supply chain risk analysis",
    ],
  },
  {
    icon: FileCheck,
    title: "AI Governance",
    description:
      "Frameworks and policies for secure AI adoption across your organization.",
    items: [
      "AI usage policy development",
      "Risk frameworks for AI adoption",
      "Secure AI development practices",
      "AI asset inventory and classification",
      "Vendor AI risk assessment criteria",
    ],
  },
];

const caseStudies = [
  {
    industry: "Financial Services",
    problem:
      "A mid-size fintech had 200+ custom roles across 3 cloud platforms with no consistency or documentation. Compliance audits were failing.",
    solution:
      "Designed a unified role taxonomy, implemented policy-as-code guardrails, and created automated role lifecycle management.",
    results: [
      "Reduced custom roles by 60%",
      "Passed SOC 2 audit on first attempt",
      "Provisioning time reduced from days to minutes",
    ],
  },
  {
    industry: "Healthcare Technology",
    problem:
      "Rapid cloud migration left security controls inconsistent across Azure and AWS workloads. No visibility into security posture.",
    solution:
      "Conducted a full multi-cloud assessment, designed security baselines, and deployed monitoring with automated remediation.",
    results: [
      "90% reduction in critical findings within 90 days",
      "Achieved HIPAA compliance across both clouds",
      "Automated 75% of security checks",
    ],
  },
  {
    industry: "SaaS Startup",
    problem:
      "Growing AI capabilities without any security review process. Engineering teams deploying ML models with broad permissions.",
    solution:
      "Developed AI security review framework, implemented least-privilege model serving, and created AI governance policies.",
    results: [
      "AI security review process integrated into CI/CD",
      "Model permissions scoped to minimum required",
      "Board-approved AI governance framework",
    ],
  },
];

const principles = [
  {
    icon: Target,
    title: "Build Minimal Permissions Upward",
    description:
      "Start with zero access and add only what's needed. Every permission should have a documented justification.",
  },
  {
    icon: Zap,
    title: "Make the Secure Path the Easy Path",
    description:
      "Security controls that create friction get bypassed. Design workflows where the secure option is the default.",
  },
  {
    icon: Shield,
    title: "Stay Ahead of Emerging Threats",
    description:
      "Cloud and AI security evolve rapidly. Proactive assessment and continuous improvement beat reactive firefighting.",
  },
];

export default function ConsultingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-grid-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-transparent dark:from-blue-600/10" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-600/20 bg-blue-600/5 px-4 py-1.5 text-sm font-medium text-blue-600 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-400">
              <Cloud className="h-4 w-4" />
              Security Consulting
            </div>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-5xl">
              Cloud & AI Security
              <br />
              <span className="gradient-text">Consulting</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-navy-600 dark:text-slate-400">
              Reduce organizational risk and optimize security operations across
              cloud and AI environments.
            </p>
          </div>
        </div>
      </section>

      {/* Cloud Security Services */}
      <section className="bg-white py-20 dark:bg-navy-900 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
            Cloud Security Services
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-navy-600 dark:text-slate-400">
            Comprehensive security services across Azure, AWS, and GCP.
          </p>

          <div className="mt-16 space-y-16">
            {cloudServices.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-slate-200/50 bg-slate-50 p-8 dark:border-navy-700/50 dark:bg-navy-800/50 lg:p-10"
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 rounded-xl bg-blue-600/10 p-3 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-navy-950 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-navy-600 dark:text-slate-400">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 grid gap-8 lg:grid-cols-3">
                  <div>
                    <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-navy-950 dark:text-white">
                      What&apos;s Included
                    </h4>
                    <ul className="space-y-2">
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-navy-600 dark:text-slate-400"
                        >
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-navy-950 dark:text-white">
                      Deliverables
                    </h4>
                    <ul className="space-y-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-navy-600 dark:text-slate-400"
                        >
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-navy-950 dark:text-white">
                      Timeline
                    </h4>
                    <p className="text-sm text-navy-600 dark:text-slate-400">
                      {service.timeline}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Security Services */}
      <section
        id="ai-security"
        className="bg-white py-20 dark:bg-navy-950 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-600/20 bg-blue-600/5 px-3 py-1 text-xs font-medium text-blue-600 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-400">
            Emerging Focus
          </div>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
            AI Security Services
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-navy-600 dark:text-slate-400">
            As AI adoption accelerates, security must keep pace. Advisory
            services for organizations building with AI.
          </p>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {aiServices.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-slate-200/50 bg-slate-50 p-8 dark:border-navy-700/50 dark:bg-navy-800/50"
              >
                <div className="mb-5 inline-flex rounded-xl bg-blue-600/10 p-3 text-blue-600 dark:bg-blue-400/10 dark:text-blue-400">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-navy-950 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-navy-600 dark:text-slate-400">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-navy-600 dark:text-slate-400"
                    >
                      <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ongoing Support */}
      <section
        id="ongoing"
        className="bg-white py-20 dark:bg-navy-900 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
            Ongoing Support
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-navy-600 dark:text-slate-400">
            Security isn&apos;t a one-time project. Flexible retainer options for
            continuous security improvement.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/50 bg-slate-50 p-8 dark:border-navy-700/50 dark:bg-navy-800/50">
              <HeartHandshake className="mb-4 h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-semibold text-navy-950 dark:text-white">
                Monthly Retainer
              </h3>
              <p className="mt-2 text-sm text-navy-600 dark:text-slate-400">
                Dedicated hours each month for ongoing security advisory,
                architecture reviews, and incident support.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/50 bg-slate-50 p-8 dark:border-navy-700/50 dark:bg-navy-800/50">
              <Shield className="mb-4 h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-semibold text-navy-950 dark:text-white">
                Incident Response
              </h3>
              <p className="mt-2 text-sm text-navy-600 dark:text-slate-400">
                Rapid response support for security incidents, breach
                investigation, and remediation guidance.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/50 bg-slate-50 p-8 dark:border-navy-700/50 dark:bg-navy-800/50">
              <Target className="mb-4 h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h3 className="text-lg font-semibold text-navy-950 dark:text-white">
                Security Advisory
              </h3>
              <p className="mt-2 text-sm text-navy-600 dark:text-slate-400">
                On-demand access for security questions, design reviews, and
                strategic security planning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach / Methodology */}
      <section className="bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
              My Approach
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Risk-focused, workflow-optimized security that enables rather than
              blocks.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="rounded-2xl border border-navy-700/50 bg-navy-800/50 p-8"
              >
                <principle.icon className="mb-4 h-8 w-8 text-blue-400" />
                <h3 className="text-lg font-semibold text-white">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="bg-white py-20 dark:bg-navy-900 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
            Case Studies
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-navy-600 dark:text-slate-400">
            Real results from real engagements (details anonymized).
          </p>

          <div className="mt-16 space-y-12">
            {caseStudies.map((study) => (
              <div
                key={study.industry}
                className="rounded-2xl border border-slate-200/50 bg-slate-50 p-8 dark:border-navy-700/50 dark:bg-navy-800/50 lg:p-10"
              >
                <span className="inline-block rounded-full bg-blue-600/10 px-3 py-1 text-xs font-medium text-blue-600 dark:bg-blue-400/10 dark:text-blue-400">
                  {study.industry}
                </span>

                <div className="mt-6 grid gap-8 lg:grid-cols-3">
                  <div>
                    <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-red-500 dark:text-red-400">
                      Challenge
                    </h4>
                    <p className="text-sm leading-relaxed text-navy-600 dark:text-slate-400">
                      {study.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      Solution
                    </h4>
                    <p className="text-sm leading-relaxed text-navy-600 dark:text-slate-400">
                      {study.solution}
                    </p>
                  </div>
                  <div>
                    <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-green-600 dark:text-green-400">
                      Results
                    </h4>
                    <ul className="space-y-2">
                      {study.results.map((result) => (
                        <li
                          key={result}
                          className="flex items-start gap-2 text-sm text-navy-600 dark:text-slate-400"
                        >
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="bg-white py-20 dark:bg-navy-950 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
                Ready to Strengthen Your
                <br />
                <span className="gradient-text">Cloud & AI Security?</span>
              </h2>
              <p className="mt-4 text-lg text-navy-600 dark:text-slate-400">
                Tell me about your organization and security goals. I&apos;ll
                respond within 24-48 hours with thoughts on how I can help.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-navy-600 dark:text-slate-400">
                  <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span>Free initial consultation</span>
                </div>
                <div className="flex items-center gap-3 text-navy-600 dark:text-slate-400">
                  <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span>NDA available before any technical discussion</span>
                </div>
                <div className="flex items-center gap-3 text-navy-600 dark:text-slate-400">
                  <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span>Flexible engagement models</span>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200/50 bg-slate-50 p-8 dark:border-navy-700/50 dark:bg-navy-800/50">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
