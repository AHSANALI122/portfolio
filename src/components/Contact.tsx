"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-28 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold md:text-5xl">
          Let&apos;s build something{" "}
          <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            great
          </span>
          .
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-zinc-400">
          Open to freelance projects — AI agents, chatbots, and full-stack web
          apps. Send a message and let&apos;s talk.
        </p>

        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${encodeURIComponent(
            "Project inquiry"
          )}`}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 font-medium text-white shadow-lg shadow-fuchsia-900/40 transition hover:scale-105"
        >
          <Mail size={18} /> {profile.email}
        </a>

        <div className="mt-10 flex justify-center gap-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-full border border-zinc-800 p-3 text-zinc-400 transition hover:border-fuchsia-500 hover:text-white"
          >
            <GithubIcon size={22} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-full border border-zinc-800 p-3 text-zinc-400 transition hover:border-fuchsia-500 hover:text-white"
          >
            <LinkedinIcon size={22} />
          </a>
        </div>
      </motion.div>

      <footer className="mt-20 text-sm text-zinc-600">
        © {new Date().getFullYear()} {profile.name}. Built with Next.js, React
        Three Fiber & Tailwind CSS.
      </footer>
    </section>
  );
}
