"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = ["About", "Skills", "Projects", "Experience", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/85 backdrop-blur-xl">
      <nav className="section-container flex h-16 items-center justify-between">
        <a href="#home" className="text-xl font-black text-white">
          Nijas<span className="text-primary">.</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-slate-300 transition hover:text-primary"
            >
              {link}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="rounded-lg border border-white/10 p-2 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-slate-300 hover:text-primary"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
