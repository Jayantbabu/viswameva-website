import Image from "next/image";
import Link from "next/link";

import { SiteShell } from "@/app/_components/site-shell";
import { company } from "@/app/_data/company";

export default function ServicesPage() {
  return (
    <SiteShell activePath="/services">
      <section className="page-section border-b border-white/10 bg-[var(--navy)] px-5 pb-20 pt-16 md:px-8 md:pb-24 md:pt-20">
        <div className="absolute inset-0">
          <Image
            src="/images/TechBlueprintTrain.png"
            alt="Technical blueprint of a train"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-24"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,23,56,0.96),rgba(2,23,56,0.86),rgba(191,215,253,0.34))]" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl">
          <span className="mb-4 block font-display text-sm font-bold uppercase tracking-[0.26em] text-[var(--accent)]">
            Our Expertise
          </span>
          <h1 className="font-display text-6xl font-black leading-none tracking-[-0.05em] text-white md:text-8xl">
            Rolling stock
            <br />
            <span className="text-[var(--accent)]">expertise.</span>
          </h1>
          <p className="mt-8 max-w-3xl text-xl leading-8 text-white/76">
            VISWAMEVA supports rolling stock projects from planning and
            productionisation to quality systems, infrastructure establishment,
            and lifecycle execution.
          </p>
        </div>
      </section>

      <div className="light-gradient-section">
        <section className="page-section border-b border-white/10 px-5 py-20 md:px-8 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-12">
          <article className="relative overflow-hidden bg-white/92 p-10 text-[var(--navy)] md:col-span-8">
            <div className="relative z-10 flex h-full flex-col">
              <div className="mb-10 flex items-center gap-4">
                <span className="font-display text-4xl font-black text-[var(--accent)]">
                  {company.expertise[0].number}
                </span>
                <div className="h-px flex-1 bg-black/10" />
              </div>
              <h2 className="font-display text-4xl font-extrabold tracking-[-0.04em]">
                {company.expertise[0].title}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-700">
                {company.expertise[0].body}
              </p>
              <div className="mt-8 space-y-3 text-sm text-slate-800">
                {company.expertise[0].bullets.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 bg-[var(--accent)]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="cta-link mt-10 text-[var(--navy)]">
                View specifications
              </Link>
            </div>
            <div className="absolute right-0 top-0 h-full w-[38%] overflow-hidden">
              <Image
                src="/images/manufacture1.png"
                alt="Manufacturing line for rolling stock"
                fill
                sizes="(min-width: 768px) 24vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,23,56,0.08),rgba(111,212,57,0.14))]" />
            </div>
          </article>

          <article className="flex flex-col bg-[var(--navy)] p-10 md:col-span-4">
            <div className="mb-10 flex items-center gap-4">
              <span className="font-display text-4xl font-black text-[var(--accent)]">
                {company.expertise[1].number}
              </span>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.04em] text-white">
              {company.expertise[1].title}
            </h2>
            <p className="mt-6 text-sm leading-7 text-white/74">
              {company.expertise[1].body}
            </p>
            <div className="mt-auto space-y-4 pt-8">
              {company.expertise[1].bullets.slice(0, 2).map((item, index) => (
                <div
                  key={item}
                  className={`border-l-2 p-4 ${
                    index === 0
                      ? "border-[var(--accent)] bg-[var(--navy-soft)]"
                      : "border-[color:rgba(111,212,57,0.4)] bg-[var(--navy-soft)]"
                  }`}
                >
                  <span className="block font-display text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
                    Active Focus
                  </span>
                  <span className="mt-2 block text-sm text-[var(--navy)]">{item}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="technical-card p-10 text-[var(--navy)] md:col-span-4">
            <div className="mb-10 flex items-center gap-4">
              <span className="font-display text-4xl font-black text-[var(--accent)]">
                {company.expertise[2].number}
              </span>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.04em] text-[var(--navy)]">
              {company.expertise[2].title}
            </h2>
            <p className="mt-6 text-sm leading-7 text-[color:rgba(2,23,56,0.74)]">
              {company.expertise[2].body}
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {company.expertise[2].bullets.map((item) => (
                <span
                  key={item}
                  className="bg-[color:rgba(2,23,56,0.08)] px-3 py-2 font-display text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[color:rgba(2,23,56,0.82)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>

          <article className="overflow-hidden bg-white/96 p-10 text-[var(--navy)] shadow-sm md:col-span-8">
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <div className="mb-10 flex items-center gap-4">
                  <span className="font-display text-4xl font-black text-[var(--accent)]">
                    {company.expertise[3].number}
                  </span>
                </div>
                <h2 className="font-display text-4xl font-extrabold tracking-[-0.04em]">
                  {company.expertise[3].title}
                </h2>
                <p className="mt-6 text-base leading-8 text-slate-700">
                  {company.expertise[3].body}
                </p>
                <Link
                  href="/contact"
                  className="mt-8 inline-flex rounded-sm bg-[var(--navy)] px-8 py-3 font-display text-sm font-bold uppercase tracking-[0.22em] text-white hover:bg-black"
                >
                  Explore support model
                </Link>
              </div>
              <div className="relative bg-slate-100 p-8">
                <div className="space-y-6">
                  {company.summaryStats.map((item) => (
                    <div key={item.label} className="border-b border-slate-300/80 pb-2">
                      <div className="flex items-end justify-between gap-3">
                        <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                          {item.label}
                        </span>
                        <span className="font-display text-2xl font-black text-[var(--accent)]">
                          {item.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-0 right-0 h-1 w-full bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent" />
              </div>
            </div>
          </article>
          </div>
        </section>

        <section className="border-b border-white/10 px-5 py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-5xl font-black leading-tight tracking-[-0.05em] text-[var(--navy)]">
                The RSS framework.
              </h2>
              <p className="mt-4 text-base leading-8 text-[color:rgba(2,23,56,0.74)]">
                A methodical approach that combines discovery, production
                establishment, and optimized execution across each program phase.
              </p>
            </div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.32em] text-[var(--accent)]">
              Proprietary methodology
            </p>
          </div>

          <div className="grid gap-14 md:grid-cols-3">
            {[
              {
                step: "A",
                title: "Discovery & Schematic",
                body: "Topographical, production, and compliance analysis to define a workable blueprint before execution starts.",
              },
              {
                step: "B",
                title: "Kinetic Execution",
                body: "Parallel planning, productionisation, tooling, supply chain setup, and infrastructure alignment across teams.",
              },
              {
                step: "C",
                title: "Systemic Optimization",
                body: "Testing, documentation, quality review, agency coordination, and operational handover to keep programs stable and scalable.",
              },
            ].map((item) => (
              <article key={item.step} className="space-y-6">
                <div className="flex h-12 w-12 items-center justify-center bg-white font-display text-xl font-black text-[var(--navy)]">
                  {item.step}
                </div>
                <h3 className="font-display text-xl font-bold text-[var(--navy)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-7 text-[color:rgba(2,23,56,0.72)]">{item.body}</p>
              </article>
            ))}
          </div>
          </div>
        </section>
      </div>

      <section className="relative overflow-hidden bg-[var(--navy)] px-5 py-24 md:px-8 md:py-32">
        <div className="absolute bottom-0 left-0 opacity-10">
          <span className="font-display text-[10rem] font-black tracking-[-0.08em] text-white md:text-[20rem]">
            ENGINEERED
          </span>
        </div>
        <div className="relative mx-auto max-w-7xl text-center">
          <h2 className="font-display text-4xl font-black tracking-[-0.04em] text-white md:text-6xl">
            Ready to build the
            <br />
            <span className="text-[var(--accent)]">next generation</span> of rail?
          </h2>
          <div className="mt-10 flex flex-col justify-center gap-6 md:flex-row">
            <Link
              href="/contact"
              className="rounded-sm bg-[var(--accent)] px-12 py-4 font-display text-sm font-black uppercase tracking-[0.24em] text-[var(--navy)] hover:brightness-110"
            >
              Consult Our Engineers
            </Link>
            <Link
              href="/about"
              className="rounded-sm border-2 border-white px-12 py-4 font-display text-sm font-black uppercase tracking-[0.24em] text-white hover:bg-white hover:text-[var(--navy)]"
            >
              Meet the Team
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
