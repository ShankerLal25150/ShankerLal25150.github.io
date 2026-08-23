"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

export default function PortfolioHero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#f7f7f5] text-[#171717]"
    >
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 sm:px-8 lg:px-12">

        {/* Navigation */}
        <nav className="flex items-center justify-between border-b border-neutral-200 py-6">
          <Link
            href="#home"
            className="text-lg font-semibold tracking-tight"
          >
            Shanker Lal
          </Link>

          <div className="hidden items-center gap-8 text-sm text-neutral-600 md:flex">
            <a
              href="#about"
              className="transition-colors hover:text-black"
            >
              About
            </a>

            <a
              href="#experience"
              className="transition-colors hover:text-black"
            >
              Experience
            </a>

            <a
              href="#projects"
              className="transition-colors hover:text-black"
            >
              Projects
            </a>

            <a
              href="#skills"
              className="transition-colors hover:text-black"
            >
              Skills
            </a>

            <a
              href="#contact"
              className="transition-colors hover:text-black"
            >
              Contact
            </a>
          </div>

          <a
            href="/Shanker_Lal_Meghwar_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium underline decoration-neutral-300 underline-offset-8 transition-colors hover:decoration-black"
          >
            CV ↗
          </a>
        </nav>

        {/* Hero Content */}
        <div className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-20">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
              Computer Science Graduate
            </p>

            <h1 className="text-[4rem] font-semibold leading-[0.92] tracking-[-0.055em] sm:text-7xl lg:text-[6.8rem]">
              Shanker Lal
              <br />
              <span className="text-neutral-400">
                Meghwar
              </span>
            </h1>

            <p className="mt-9 max-w-2xl text-xl leading-relaxed text-neutral-600 sm:text-2xl">
              I build practical{" "}
              <strong className="font-semibold text-neutral-900">
                data, machine learning, and software systems.
              </strong>
            </p>

            {/* Contact Information */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-neutral-500">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Budapest, Hungary
              </span>

              <a
                href="mailto:meghwarshanker24@gmail.com"
                className="transition-colors hover:text-black"
              >
                meghwarshanker24@gmail.com
              </a>
            </div>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-medium transition-colors hover:bg-neutral-100"
              >
                Get in touch
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-10 flex gap-6 text-sm">
              <a
                href="https://github.com/ShankerLal25150"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-neutral-300 underline-offset-8 hover:decoration-black"
              >
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/shanker-lal-meghwar"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-neutral-300 underline-offset-8 hover:decoration-black"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right Side - Organic / Liquid Photo */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex items-center justify-center lg:justify-end"
          >
            <div className="relative flex items-center justify-center">

              {/* Very subtle background glow */}
              <div className="absolute h-[260px] w-[260px] rounded-full bg-neutral-300/20 blur-3xl sm:h-[300px] sm:w-[300px]" />

              {/* Organic image */}
              <div className="liquid-photo relative h-[270px] w-[270px] overflow-hidden bg-neutral-200 sm:h-[300px] sm:w-[300px]">

                <Image
                  src="/me.png"
                  alt="Shanker Lal Meghwar"
                  fill
                  priority
                  className="liquid-photo-image object-cover object-center"
                  sizes="(max-width: 640px) 270px, 300px"
                />

              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom */}
        <a
          href="#about"
          className="flex items-center gap-2 border-t border-neutral-200 py-5 text-xs uppercase tracking-[0.18em] text-neutral-400 transition-colors hover:text-neutral-700"
        >
          <ArrowDown className="h-4 w-4" />
          Scroll to explore
        </a>
      </div>
    </section>
  );
}