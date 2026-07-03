"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/ministries", label: "Ministries" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-slate-950/75 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 text-white">
          <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 shadow-lg ring-1 ring-white/30">
            <Image src="/logo/kag-logo.jpg" alt="KAG Kahawa Sukari logo" width={40} height={40} className="h-full w-full object-contain" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-xs font-black uppercase tracking-[0.28em] text-white/70">Kenya Assemblies of God</span>
            <span className="text-lg font-extrabold tracking-wide text-white">KAG Kahawa Sukari</span>
          </span>
        </Link>

        <button
          type="button"
          className="rounded border border-white/25 px-3 py-2 text-sm font-bold text-white md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          Menu
        </button>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-extrabold uppercase tracking-wide text-white transition-opacity hover:opacity-75"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {open ? (
        <nav className="border-t border-white/15 bg-slate-950/95 px-4 py-3 md:hidden">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-bold uppercase tracking-wide text-white"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
