"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-sm font-mono uppercase tracking-widest text-fuchsia-400"
      >
        Selected Projects
      </motion.h2>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.href}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900/80 to-zinc-900/30 p-6 backdrop-blur transition hover:border-fuchsia-500/50"
          >
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-fuchsia-600/10 blur-2xl transition group-hover:bg-fuchsia-600/20" />
            <div className="relative">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-semibold text-zinc-100">
                  {p.title}
                </h3>
                <ArrowUpRight
                  className="shrink-0 text-zinc-500 transition group-hover:text-fuchsia-400"
                  size={20}
                />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {p.blurb}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-zinc-700 bg-white/5 px-3 py-1 text-xs text-zinc-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
