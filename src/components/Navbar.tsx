"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Shield } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/consulting", label: "Consulting" },
  { href: "/education", label: "Education" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/connect", label: "Connect" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/10 bg-white/80 backdrop-blur-md dark:border-navy-800/50 dark:bg-navy-950/80">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight"
        >
          <Shield className="h-7 w-7 text-blue-600" />
          <span className="text-navy-950 dark:text-white">
            Subtle<span className="text-blue-600">Tech</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-navy-700 transition-colors hover:bg-slate-200/50 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-navy-800/50 dark:hover:text-blue-400"
            >
              {link.label}
            </Link>
          ))}
          <div className="ml-2 flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/consulting#contact"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-navy-700 hover:bg-slate-200/50 dark:text-slate-300 dark:hover:bg-navy-800"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-slate-200/10 bg-white dark:border-navy-800/50 dark:bg-navy-950 md:hidden">
          <div className="space-y-1 px-4 pb-4 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-3 py-2 text-base font-medium text-navy-700 transition-colors hover:bg-slate-200/50 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-navy-800/50 dark:hover:text-blue-400"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/consulting#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 block rounded-lg bg-blue-600 px-3 py-2 text-center text-base font-medium text-white transition-colors hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
