"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, site } from "../lib/site";
import { buttonStyles } from "./ui";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <span className="grid h-8 w-8 place-items-center rounded-xl border border-emerald-400/30 bg-emerald-400/10">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-emerald-300" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="6" cy="7" r="2" />
          <circle cx="18" cy="7" r="2" />
          <circle cx="12" cy="17" r="2" />
          <path d="M7.7 8.2 10.6 15.3M16.3 8.2 13.4 15.3M8 7h8" strokeLinecap="round" />
        </svg>
      </span>
      <span className="font-semibold tracking-tight">{site.name}</span>
    </Link>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm text-white/70 md:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/demo" className={`${buttonStyles.primary} hidden !py-2 sm:inline-flex`}>
            Try the demo
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/10 px-4 pb-4 md:hidden">
          <ul className="flex flex-col py-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 text-white/80 hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/demo" onClick={() => setOpen(false)} className={`${buttonStyles.primary} w-full`}>
            Try the demo
          </Link>
        </nav>
      )}
    </header>
  );
}
