import Link from "next/link";
import Image from "next/image";

import { MobileNav } from "@/app/_components/mobile-nav";
import { company } from "@/app/_data/company";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

type SiteShellProps = {
  activePath: string;
  children: React.ReactNode;
};

export function SiteShell({ activePath, children }: SiteShellProps) {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[color:rgba(2,23,56,0.82)] backdrop-blur-xl md:overflow-visible">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-8">
          <Link
            href="/"
            aria-label={`${company.shortName} home`}
            className="relative block h-14 w-48 shrink-0 overflow-hidden md:h-16 md:w-64"
          >
            <Image
              src="/images/logoHeader.png"
              alt={company.shortName}
              fill
              sizes="(min-width: 768px) 16rem, 12rem"
              className="object-cover object-[center_58%]"
              priority
            />
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => {
              const isActive = activePath === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-display text-sm font-bold uppercase tracking-[0.24em] transition-colors ${
                    isActive
                      ? "border-b-2 border-[var(--accent)] pb-1 text-[var(--accent)]"
                      : "text-white/75 hover:text-[var(--accent)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/contact"
            className="hidden rounded-sm bg-[var(--accent)] px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.25em] text-[var(--navy)] transition hover:brightness-110 md:inline-flex"
          >
            Request Consultation
          </Link>
          <MobileNav activePath={activePath} items={navItems} />
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-white/10 bg-[var(--navy)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 md:px-8">
          <div className="space-y-4 md:col-span-1">
            <p className="font-display text-xl font-bold uppercase tracking-[0.18em] text-white">
              {company.shortName}
            </p>
            <p className="max-w-xs text-sm leading-7 text-white/65">
              {company.description}
            </p>
          </div>
          <div className="space-y-4">
            <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-[var(--accent)]">
              Expertise
            </p>
            <div className="space-y-2 text-sm text-white/65">
              {company.expertise.slice(0, 3).map((item) => (
                <p key={item.id}>{item.title}</p>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-[var(--accent)]">
              Contact
            </p>
            <div className="space-y-2 text-sm text-white/65">
              <p>{company.contact.phone}</p>
              <p>{company.contact.email}</p>
              <p>{company.contact.address.join(", ")}</p>
            </div>
          </div>
          <div className="space-y-4">
            <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-[var(--accent)]">
              Routes
            </p>
            <div className="space-y-2 text-sm">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-white/65 transition hover:translate-x-1 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 px-5 py-6 text-xs text-white/40 md:flex-row md:items-center md:justify-between md:px-8">
          <p>{company.name}</p>
          <p>{company.tagline}</p>
        </div>
      </footer>
    </>
  );
}
