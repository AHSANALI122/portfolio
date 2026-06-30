"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Mail, ArrowDown } from "lucide-react";
import { GithubIcon } from "./icons";
import { profile } from "@/lib/data";

// 3D scene is client-only and lazy-loaded so it never blocks first paint.
const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* 3D accent layer */}
      <div className="pointer-events-none absolute inset-0 opacity-90 md:pointer-events-auto">
        <Scene3D />
      </div>
      {/* gradient fade so text stays readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a12] via-[#0a0a12]/70 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-3 font-mono text-sm tracking-widest text-fuchsia-400"
        >
          {profile.location}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-7xl"
        >
          {profile.name}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-2xl font-semibold text-transparent md:text-3xl"
        >
          {profile.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-5 max-w-xl text-lg text-zinc-300"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3 font-medium text-white shadow-lg shadow-fuchsia-900/40 transition hover:scale-105"
          >
            <Mail size={18} /> Hire Me
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-white/5 px-6 py-3 font-medium text-zinc-200 backdrop-blur transition hover:border-zinc-500 hover:bg-white/10"
          >
            <GithubIcon size={18} /> View GitHub
          </a>
        </motion.div>
      </div>

      <a
        href="#projects"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-zinc-500 transition hover:text-zinc-300"
        aria-label="Scroll to projects"
      >
        <ArrowDown className="animate-bounce" />
      </a>
    </section>
  );
}
