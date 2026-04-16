import Link from "next/link";

import { PlaceholderImage } from "@/app/_components/placeholder-image";
import { SiteShell } from "@/app/_components/site-shell";
import { company } from "@/app/_data/company";

export default function HomePage() {
  return (
    <SiteShell activePath="/">
      <section className="page-section border-b border-white/10 bg-[var(--navy)] px-5 pb-20 pt-16 md:px-8 md:pb-24 md:pt-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="mb-6 inline-block border-l-4 border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.28em] text-[var(--accent)]">
              {company.heroLabel}
            </span>
            <h1 className="max-w-4xl font-display text-5xl font-bold leading-none tracking-[-0.04em] text-white md:text-7xl">
              {company.heroTitle}
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/78 md:text-xl">
              {company.heroBody}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/services"
                className="rounded-sm bg-[var(--accent)] px-8 py-4 font-display text-sm font-bold uppercase tracking-[0.24em] text-white hover:brightness-110"
              >
                Explore Capabilities
              </Link>
              <div className="flex items-center gap-4 text-white">
                <span className="font-display text-4xl font-black text-[var(--accent)]">
                  30+
                </span>
                <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-white/72">
                  Years of PSU
                  <br />
                  Experience
                </span>
              </div>
            </div>
          </div>
          <div className="md:col-span-5">
            <PlaceholderImage
              title="Rolling Stock Programs"
              subtitle="Temporary visual placeholder"
              className="aspect-[4/5] rounded-xl"
            />
          </div>
        </div>
      </section>

      <section className="page-section border-b border-white/10 px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-white md:text-5xl">
              A legacy of precision.
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-white/74">
              {company.description}
            </p>
            <div className="mt-8 h-0.5 w-40 bg-[var(--accent)]" />
          </div>
          <div className="grid gap-8 md:col-span-8 md:grid-cols-2">
            {company.expertise.slice(0, 2).map((item) => (
              <article
                key={item.id}
                className="technical-card rounded-lg p-8 hover:bg-white/12"
              >
                <p className="font-display text-4xl font-black text-[var(--accent)]">
                  {item.number}
                </p>
                <h3 className="mt-5 font-display text-2xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/72">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section border-b border-white/10 bg-[color:rgba(85,98,112,0.58)] px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2 md:items-start">
          <div className="space-y-12">
            <div className="relative">
              <p className="absolute -top-8 left-0 font-display text-6xl font-black uppercase tracking-[-0.06em] text-white/7 md:text-7xl">
                Vision
              </p>
              <div className="relative">
                <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
                  Our Vision
                </h2>
                <p className="mt-6 border-l-4 border-[var(--accent)] pl-6 text-lg leading-8 text-white/82">
                  {company.vision}
                </p>
              </div>
            </div>
            <div className="relative pt-8">
              <p className="absolute -top-8 left-0 font-display text-6xl font-black uppercase tracking-[-0.06em] text-white/7 md:text-7xl">
                Mission
              </p>
              <div className="relative">
                <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
                  Our Mission
                </h2>
                <div className="mt-6 space-y-4">
                  {company.mission.map((item) => (
                    <div key={item} className="flex gap-4">
                      <span className="mt-1 h-2.5 w-2.5 shrink-0 bg-[var(--accent)]" />
                      <p className="text-base leading-8 text-white/78">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <PlaceholderImage
                title="Manufacturing Readiness"
                subtitle="Temporary asset"
                className="h-64 rounded-lg"
              />
              <div className="rounded-lg bg-[var(--navy)] p-6">
                <p className="font-display text-3xl font-black text-white">30+</p>
                <p className="mt-2 font-display text-xs font-bold uppercase tracking-[0.24em] text-white/65">
                  Years of institutional knowledge
                </p>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="rounded-lg bg-[var(--accent)] p-6 text-white">
                <p className="font-display text-3xl font-black">
                  {company.keyPeople.length}
                </p>
                <p className="mt-2 font-display text-xs font-bold uppercase tracking-[0.24em] text-white/75">
                  Senior leaders featured
                </p>
              </div>
              <PlaceholderImage
                title="Infrastructure Advisory"
                subtitle="Temporary asset"
                accent="light"
                className="h-64 rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[var(--navy)] px-5 py-12 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8">
          <p className="font-display text-xs font-bold uppercase tracking-[0.32em] text-white/38">
            Proven Across Programs
          </p>
          <div className="flex flex-wrap gap-8">
            {company.sectors.slice(0, 4).map((sector) => (
              <span
                key={sector}
                className="font-display text-lg font-black uppercase tracking-[0.12em] text-white/78"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
