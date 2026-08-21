"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

export default function PortfolioContact() {
  return (
    <section
      id="contact"
      className="bg-[#f7f7f5] px-6 py-24 text-[#171717] dark:bg-[#0f1012] dark:text-[#f5f5f5] sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        {/* Contact content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-black/10 pt-10 dark:border-white/10"
        >
          <div className="grid gap-12 md:grid-cols-[1fr_auto] md:items-end">
            {/* Left */}
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-black/40 dark:text-white/40">
                Contact
              </p>

              <h2 className="mt-5 max-w-2xl text-5xl font-semibold tracking-[-0.045em] sm:text-6xl">
                Let&apos;s work
                <br />
                <span className="text-black/40 dark:text-white/40">
                  together.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-black/60 dark:text-white/60">
                I&apos;m open to opportunities in data science, machine
                learning, software development, and related technical roles.
              </p>

              <a
                href="mailto:meghwarshanker24@gmail.com"
                className="mt-8 inline-flex items-center gap-2 border-b border-black/40 pb-2 text-base font-medium transition-colors hover:border-black dark:border-white/40 dark:hover:border-white"
              >
                meghwarshanker24@gmail.com
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Right - links */}
            <div className="flex flex-col gap-4 md:min-w-[180px]">
              <a
                href="mailto:meghwarshanker24@gmail.com"
                className="group flex items-center justify-between border-b border-black/10 pb-3 text-sm dark:border-white/10"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-black/45 dark:text-white/45" />
                  Email
                </span>

                <ArrowUpRight className="h-4 w-4 text-black/35 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 dark:text-white/35" />
              </a>

              <a
                href="https://github.com/ShankerLal25150"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-black/10 pb-3 text-sm dark:border-white/10"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-black/45 dark:text-white/45" />
                  GitHub
                </span>

                <ArrowUpRight className="h-4 w-4 text-black/35 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 dark:text-white/35" />
              </a>

              <a
                href="https://linkedin.com/in/shanker-lal-meghwar"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-black/10 pb-3 text-sm dark:border-white/10"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-black/45 dark:text-white/45" />
                  LinkedIn
                </span>

                <ArrowUpRight className="h-4 w-4 text-black/35 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 dark:text-white/35" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-24 border-t border-black/10 pt-6 dark:border-white/10">
          <div className="flex flex-col justify-between gap-3 text-xs text-black/40 dark:text-white/40 sm:flex-row">
            <p>© 2026 Shanker Lal Meghwar. All rights reserved.</p>

            <p>Based in Hungary</p>
          </div>
        </footer>
      </div>
    </section>
  );
}