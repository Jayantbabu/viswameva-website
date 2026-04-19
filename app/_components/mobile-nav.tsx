"use client";

import { useState } from "react";
import Link from "next/link";

type NavItem = {
  href: string;
  label: string;
};

type MobileNavProps = {
  activePath: string;
  items: NavItem[];
};

export function MobileNav({ activePath, items }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-white/5 text-white"
      >
        <span className="flex w-5 flex-col gap-1.5">
          <span
            className={`block h-0.5 w-full bg-current transition-transform ${
              isOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-full bg-current transition-opacity ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-0.5 w-full bg-current transition-transform ${
              isOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </span>
      </button>

      {isOpen ? (
        <div className="absolute right-0 top-full z-50 mt-3 w-[18rem] rounded-sm border border-white/10 bg-[color:rgba(2,23,56,0.96)] p-4 shadow-2xl backdrop-blur-xl">
          <nav className="flex flex-col gap-2">
            {items.map((item) => {
              const isActive = activePath === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-sm px-3 py-3 font-display text-sm font-bold uppercase tracking-[0.22em] transition-colors ${
                    isActive
                      ? "bg-white/8 text-[var(--accent)]"
                      : "text-white/82 hover:bg-white/6 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-sm bg-[var(--accent)] px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.24em] text-[var(--navy)]"
            >
              Request Consultation
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
