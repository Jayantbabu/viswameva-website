import Image from "next/image";

import { SiteShell } from "@/app/_components/site-shell";
import { company } from "@/app/_data/company";

export default function ContactPage() {
  return (
    <SiteShell activePath="/contact">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-16 md:px-8 md:pb-28 md:pt-20">
        <section className="mb-24 grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="mb-4 block font-display text-sm font-bold uppercase tracking-[0.26em] text-[var(--accent)]">
              Engineered Communication
            </span>
            <h1 className="font-display text-6xl font-black leading-none tracking-[-0.05em] text-white md:text-8xl">
              Let&apos;s start the
              <span className="text-[var(--accent)]"> engine.</span>
            </h1>
            <p className="mt-8 max-w-xl text-xl leading-8 text-white/78">
              Whether you are a new entrant, an expanding manufacturer, or an
              allied industry partner, we can help shape the next phase of your
              rolling stock program.
            </p>
          </div>
          <div className="relative h-64 overflow-hidden rounded-[1.5rem] border border-white/12 lg:col-span-5 lg:h-[25rem]">
            <Image
              src="/images/train5.jpg"
              alt="Train exterior for contact hero"
              fill
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,66,115,0.18),rgba(23,66,115,0.58))]" />
            <div className="placeholder-grid" />
            <div className="placeholder-bracket" />
            <div className="absolute right-5 top-5 font-display text-6xl font-thin text-[color:rgba(111,212,57,0.65)]">
              /
            </div>
          </div>
        </section>

        <div className="light-gradient-section rounded-[2rem] px-6 py-8 md:px-10 md:py-10">
          <div className="grid gap-8 lg:grid-cols-3">
          <section className="technical-card border border-white/10 p-8 text-[var(--navy)] md:p-10 lg:col-span-2 lg:p-12">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[var(--navy)]">
              Project Inquiry Form
            </h2>
            <form className="mt-10 space-y-8">
              <div className="grid gap-8 md:grid-cols-2">
                <label className="space-y-2">
                  <span className="inline-block px-2 font-display text-xs font-bold uppercase tracking-[0.22em] text-[color:rgba(2,23,56,0.6)]">
                    Full Name
                  </span>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full border-0 border-b-2 border-[color:rgba(2,23,56,0.2)] bg-white/35 px-2 py-4 text-[var(--navy)] outline-none placeholder:text-[color:rgba(2,23,56,0.38)] focus:border-[var(--accent)]"
                  />
                </label>
                <label className="space-y-2">
                  <span className="inline-block px-2 font-display text-xs font-bold uppercase tracking-[0.22em] text-[color:rgba(2,23,56,0.6)]">
                    Company Entity
                  </span>
                  <input
                    type="text"
                    placeholder="Company name"
                    className="w-full border-0 border-b-2 border-[color:rgba(2,23,56,0.2)] bg-white/35 px-2 py-4 text-[var(--navy)] outline-none placeholder:text-[color:rgba(2,23,56,0.38)] focus:border-[var(--accent)]"
                  />
                </label>
              </div>
              <div className="grid gap-8 md:grid-cols-2">
                <label className="space-y-2">
                  <span className="inline-block px-2 font-display text-xs font-bold uppercase tracking-[0.22em] text-[color:rgba(2,23,56,0.6)]">
                    Industry Sector
                  </span>
                  <select className="w-full border-0 border-b-2 border-[color:rgba(2,23,56,0.2)] bg-white/35 px-2 py-4 text-[var(--navy)] outline-none focus:border-[var(--accent)]">
                    {company.sectors.map((sector) => (
                      <option key={sector} className="text-black">
                        {sector}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-2">
                  <span className="inline-block px-2 font-display text-xs font-bold uppercase tracking-[0.22em] text-[color:rgba(2,23,56,0.6)]">
                    Email Address
                  </span>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    className="w-full border-0 border-b-2 border-[color:rgba(2,23,56,0.2)] bg-white/35 px-2 py-4 text-[var(--navy)] outline-none placeholder:text-[color:rgba(2,23,56,0.38)] focus:border-[var(--accent)]"
                  />
                </label>
              </div>
              <label className="space-y-2">
                <span className="inline-block px-2 font-display text-xs font-bold uppercase tracking-[0.22em] text-[color:rgba(2,23,56,0.6)]">
                  Brief Scope of Inquiry
                </span>
                <textarea
                  rows={4}
                  placeholder="Share your project requirements or consultancy needs..."
                  className="w-full resize-none border-0 border-b-2 border-[color:rgba(2,23,56,0.2)] bg-white/35 px-2 py-4 text-[var(--navy)] outline-none placeholder:text-[color:rgba(2,23,56,0.38)] focus:border-[var(--accent)]"
                />
              </label>
              <button
                type="submit"
                className="mt-2 inline-flex items-center gap-4 bg-[var(--accent)] px-10 py-5 font-display text-sm font-black uppercase tracking-[0.24em] text-[var(--navy)] hover:brightness-110"
              >
                Initialize Consultation
                <span aria-hidden>→</span>
              </button>
            </form>
          </section>

          <aside className="space-y-8">
            <article className="relative overflow-hidden bg-[var(--navy)] p-10">
              <span className="mb-6 block font-display text-xs font-bold uppercase tracking-[0.24em] text-[var(--accent)]">
                Global Headquarters
              </span>
              <h3 className="font-display text-xl font-bold tracking-[-0.03em] text-white">
                VISWAMEVA Rolling Stock Solutions & Services Pvt. Ltd.
              </h3>
              <p className="mt-4 text-base leading-8 text-white/74">
                {company.contact.address[0]}
                <br />
                {company.contact.address[1]}
              </p>
            </article>

            <article className="technical-card border border-white/10 p-10">
              <div>
                <h4 className="mb-4 font-display text-xs font-bold uppercase tracking-[0.24em] text-[var(--accent)]">
                  Direct Lines
                </h4>
                <div className="space-y-4">
                  <p className="text-black">{company.contact.phone}</p>
                  <p className="text-black">{company.contact.email}</p>
                </div>
              </div>
              <div className="mt-8">
                <h4 className="mb-4 font-display text-xs font-bold uppercase tracking-[0.24em] text-[var(--accent)]">
                  Operational Hours
                </h4>
                <p className="text-sm leading-7 text-black/72">
                  Monday to Friday
                  <br />
                  09:00 to 18:00 IST
                </p>
              </div>
              <div className="relative mt-8 h-48 overflow-hidden rounded-lg border border-[color:rgba(2,23,56,0.12)]">
                <iframe
                  title="VISWAMEVA location map"
                  src="https://www.google.com/maps?q=Bengaluru,India&z=11&output=embed"
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </article>
          </aside>
          </div>

          <section className="mt-24 grid gap-px bg-[color:rgba(2,23,56,0.08)] md:grid-cols-2">
            <div className="bg-transparent px-6 py-16 md:px-12">
              <h3 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[var(--navy)]">
              Urgent Fleet Support?
              </h3>
              <p className="mt-4 max-w-xl text-base leading-8 text-[color:rgba(2,23,56,0.72)]">
              We can coordinate guidance for active manufacturing, inspection,
              and technical process issues that need quick review.
              </p>
              <a href={`mailto:${company.contact.email}`} className="cta-link mt-8 text-[var(--navy)]">
              Email support desk
              </a>
            </div>
            <div className="bg-transparent px-6 py-16 md:px-12">
              <h3 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[var(--navy)]">
              Partner Introductions
              </h3>
              <p className="mt-4 max-w-xl text-base leading-8 text-[color:rgba(2,23,56,0.72)]">
              Reach out if you want to discuss green field projects, new rolling
              stock programs, or long-term consultancy partnerships.
              </p>
              <a href={`tel:${company.contact.phone.replace(/[^+\d]/g, "")}`} className="cta-link mt-8 text-[var(--navy)]">
              Call VISWAMEVA
              </a>
            </div>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
