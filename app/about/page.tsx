import Link from "next/link";

import { PlaceholderImage } from "@/app/_components/placeholder-image";
import { SiteShell } from "@/app/_components/site-shell";
import { company } from "@/app/_data/company";

export default function AboutPage() {
  return (
    <SiteShell activePath="/about">
      <section className="page-section border-b border-white/10 bg-[var(--navy)] px-5 pb-20 pt-14 md:px-8 md:pb-24 md:pt-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <span className="mb-6 inline-block bg-[var(--accent)] px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.26em] text-white">
              Established Excellence
            </span>
            <h1 className="font-display text-5xl font-bold leading-none tracking-[-0.04em] text-white md:text-7xl">
              Engineering the
              <br />
              <span className="text-[var(--accent)]">future of rolling stock</span>
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/78 md:text-xl">
              {company.description} {company.tagline}
            </p>
          </div>
        </div>
      </section>

      <section className="page-section border-b border-white/10 px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <PlaceholderImage
              title="Leadership Experience"
              subtitle="Temporary asset"
              className="aspect-square rounded-sm"
            />
            <div className="ml-auto mt-[-2rem] hidden max-w-xs bg-[var(--accent)] p-8 text-white shadow-2xl md:block">
              <p className="font-display text-4xl font-black leading-none">30+</p>
              <p className="mt-3 font-display text-xs font-bold uppercase tracking-[0.24em]">
                Years of Defence PSU experience
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-white md:text-5xl">
              A legacy of technical authority
            </h2>
            <div className="mt-8 space-y-6 text-lg leading-8 text-white/76">
              <p>
                Our team was formed by seasoned professionals from Defence PSU
                environments deeply involved in the manufacture of rolling stock
                products. That heritage shapes how we plan, qualify, establish,
                and monitor each industrial system.
              </p>
              <p>
                We work with manufacturers and allied industries as practical
                delivery partners, bringing structure to production engineering,
                process establishment, quality systems, infrastructure planning,
                and lifecycle support.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {company.summaryStats.slice(0, 2).map((item) => (
                <div key={item.label} className="glass-panel rounded-lg p-6">
                  <p className="font-display text-2xl font-black text-[var(--accent)]">
                    {item.value}
                  </p>
                  <p className="mt-2 font-display text-xs font-bold uppercase tracking-[0.24em] text-white/64">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-section border-b border-white/10 bg-[color:rgba(85,98,112,0.5)] px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-12">
          <article className="rounded-xl bg-[var(--navy)] p-10 md:col-span-7">
            <div className="mb-10 flex items-center gap-4">
              <span className="h-12 w-12 bg-[var(--accent)]" />
              <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white">
                The Vision
              </h2>
            </div>
            <p className="text-2xl font-light leading-10 text-white md:text-3xl">
              {company.vision}
            </p>
          </article>

          <article className="technical-card rounded-xl p-10 md:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-white">
              The Mission
            </h2>
            <div className="mt-8 space-y-4">
              {company.mission.map((item) => (
                <div key={item} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 bg-[var(--accent)]" />
                  <p className="text-sm leading-7 text-white/78">{item}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="page-section border-b border-white/10 px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-white md:text-5xl">
              The seasoned vanguard
            </h2>
            <div className="mx-auto mt-5 h-1 w-20 bg-[var(--accent)]" />
            <p className="mt-6 text-base leading-8 text-white/72">
              The company is led by experienced professionals from BEML and
              related manufacturing leadership roles across rail programs.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {company.keyPeople.map((person, index) => (
              <article
                key={person.name}
                className={`rounded-sm p-8 transition-colors hover:bg-[var(--navy)] ${
                  index === 1 ? "bg-white/16" : "bg-white/10"
                }`}
              >
                <div className="mb-6 h-20 w-20 rounded-full border-2 border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),rgba(38,194,137,0.22))]" />
                <h3 className="font-display text-xl font-bold text-white">
                  {person.name}
                </h3>
                <p className="mt-2 font-display text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
                  {person.role}
                </p>
                <p className="mt-4 text-sm leading-7 text-white/76">
                  {person.note}
                </p>
                <p className="mt-4 text-sm leading-7 text-white/72">
                  {person.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--navy)] px-5 py-20 md:px-8 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(38,194,137,0.2),transparent)]" />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white md:text-4xl">
              Consult with technical authority.
            </h2>
            <p className="mt-4 text-base leading-8 text-white/72">
              Leverage the leadership team&apos;s production, quality, and
              infrastructure experience for your next rolling stock project.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-sm bg-[var(--accent)] px-10 py-4 font-display text-sm font-bold uppercase tracking-[0.24em] text-white hover:brightness-110"
            >
              Request a Brief
            </Link>
            <Link
              href="/services"
              className="rounded-sm border border-white/25 px-10 py-4 font-display text-sm font-bold uppercase tracking-[0.24em] text-white hover:bg-white hover:text-[var(--navy)]"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
