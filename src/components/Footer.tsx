import Link from "next/link";
import { Shield, Linkedin, Twitter, Github, MessageCircle, Mail } from "lucide-react";

const footerLinks = {
  services: [
    { href: "/consulting", label: "Cloud Security" },
    { href: "/consulting#ai-security", label: "AI Security" },
    { href: "/consulting#ongoing", label: "Ongoing Support" },
  ],
  learn: [
    { href: "/education", label: "Mentorship" },
    { href: "/education#workshops", label: "Workshops" },
    { href: "/blog", label: "Blog" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "/connect", label: "Connect" },
    { href: "/consulting#contact", label: "Contact" },
  ],
};

const socialLinks = [
  { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
  { href: "https://twitter.com", icon: Twitter, label: "Twitter/X" },
  { href: "https://github.com", icon: Github, label: "GitHub" },
  { href: "https://discord.com", icon: MessageCircle, label: "Discord" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200/10 bg-white dark:border-navy-800/50 dark:bg-navy-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold">
              <Shield className="h-7 w-7 text-blue-600" />
              <span className="text-navy-950 dark:text-white">
                Subtle<span className="text-blue-600">Tech</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-600 dark:text-slate-400">
              Helping organizations secure cloud and AI environments while
              empowering engineers to build cutting-edge security expertise.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg p-2 text-navy-600 transition-colors hover:bg-slate-200/50 hover:text-blue-600 dark:text-slate-400 dark:hover:bg-navy-800 dark:hover:text-blue-400"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-navy-950 dark:text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-navy-950 dark:text-white">
              Learn
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.learn.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-navy-950 dark:text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200/10 pt-8 dark:border-navy-800/50 sm:flex-row">
          <p className="text-sm text-navy-600 dark:text-slate-400">
            &copy; {new Date().getFullYear()} SubtleTech. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="mailto:hello@subtletech.io"
              className="flex items-center gap-1 text-sm text-navy-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              <Mail className="h-4 w-4" />
              hello@subtletech.io
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
