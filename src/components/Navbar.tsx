"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled
          ? "border-b border-zinc-800/80 bg-[#0a0a12]/80 backdrop-blur"
          : ""
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="font-bold tracking-tight text-zinc-100">
          {profile.name.split(" ")[0]}
          <span className="text-fuchsia-500">.</span>
        </a>
        <ul className="hidden gap-8 text-sm text-zinc-400 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition hover:text-zinc-100">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="rounded-full border border-fuchsia-500/50 px-4 py-1.5 text-sm text-fuchsia-300 transition hover:bg-fuchsia-500/10"
        >
          Hire Me
        </a>
      </nav>
    </header>
  );
}
