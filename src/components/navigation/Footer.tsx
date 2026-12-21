
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail, BookOpen, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const socialLinks = [
  {
    href: "https://github.com/oduyemi",
    label: "GitHub",
    icon: Github,
  },
  {
    href: "https://www.linkedin.com/in/opeyemi-oduyemi-bba776124/",
    label: "LinkedIn",
    icon: Linkedin,
  },
  {
    href: "mailto:hello@oduyemi.dev",
    label: "Email",
    icon: Mail,
  },
  {
    href: "https://oduyemi.hashnode.dev/",
    label: "Blog",
    icon: BookOpen,
  },
];

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-12">

        {/* Main Footer */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">

          {/* Logo and Message */}
          <div className="flex flex-col gap-4">
            <Link href="/" aria-label="Home" className="w-fit">
              <Image
                src="/images/logo/logo_black.png"
                alt="Oduyemi"
                width={140}
                height={45}
                className="h-auto w-28 object-contain"
                priority
              />
            </Link>

            <p className="max-w-sm text-sm leading-6 text-neutral-500">
              I build things people didn't realize they needed — until they do.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon;

              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    link.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={link.label}
                  title={link.label}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
                >
                  <Icon size={18} strokeWidth={1.8} />
                </motion.a>
              );
            })}

            <motion.a
              href="mailto:hello@oduyemi.dev"
              whileHover={{ x: 3 }}
              className="ml-2 hidden items-center gap-2 text-sm font-semibold text-neutral-900 transition-colors hover:text-neutral-500 md:inline-flex"
            >
              Let's talk
              <ArrowUpRight size={16} />
            </motion.a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-9 flex flex-col gap-3 border-t border-neutral-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} Oduyemi. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="w-fit text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-950"
          >
            Back to top ↑
          </button>
        </div>

      </div>
    </footer>
  );
};
