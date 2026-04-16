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
          <div className="placeholder-panel h-64 lg:col-span-5 lg:h-[25rem]">
            <div className="placeholder-grid" />
            <div className="placeholder-wash" />
            <div className="placeholder-bracket" />
            <div className="absolute right-5 top-5 font-display text-6xl font-thin text-[color:rgba(38,194,137,0.65)]">
              /
            </div>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-3">
          <section className="technical-card border border-white/10 p-10 lg:col-span-2">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white">
              Project Inquiry Form
            </h2>
            <form className="mt-10 space-y-8">
              <div className="grid gap-8 md:grid-cols-2">
                <label className="space-y-2">
                  <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-white/60">
                    Full Name
                  </span>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full border-0 border-b-2 border-white/20 bg-white/5 px-0 py-4 text-white outline-none placeholder:text-white/30 focus:border-[var(--accent)]"
                  />
                </label>
                <label className="space-y-2">
                  <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-white/60">
                    Company Entity
                  </span>
                  <input
                    type="text"
                    placeholder="Company name"
                    className="w-full border-0 border-b-2 border-white/20 bg-white/5 px-0 py-4 text-white outline-none placeholder:text-white/30 focus:border-[var(--accent)]"
                  />
                </label>
              </div>
              <div className="grid gap-8 md:grid-cols-2">
                <label className="space-y-2">
                  <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-white/60">
                    Industry Sector
                  </span>
                  <select className="w-full border-0 border-b-2 border-white/20 bg-white/5 px-0 py-4 text-white outline-none focus:border-[var(--accent)]">
                    {company.sectors.map((sector) => (
                      <option key={sector} className="text-black">
                        {sector}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-2">
                  <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-white/60">
                    Email Address
                  </span>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    className="w-full border-0 border-b-2 border-white/20 bg-white/5 px-0 py-4 text-white outline-none placeholder:text-white/30 focus:border-[var(--accent)]"
                  />
                </label>
              </div>
              <label className="space-y-2">
                <span className="font-display text-xs font-bold uppercase tracking-[0.22em] text-white/60">
                  Brief Scope of Inquiry
                </span>
                <textarea
                  rows={4}
                  placeholder="Share your project requirements or consultancy needs..."
                  className="w-full resize-none border-0 border-b-2 border-white/20 bg-white/5 px-0 py-4 text-white outline-none placeholder:text-white/30 focus:border-[var(--accent)]"
                />
              </label>
              <button
                type="submit"
                className="inline-flex items-center gap-4 bg-[var(--accent)] px-10 py-5 font-display text-sm font-black uppercase tracking-[0.24em] text-white hover:brightness-110"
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
                VISWAMEVA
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
                  <p className="text-white">{company.contact.phone}</p>
                  <p className="text-white">{company.contact.email}</p>
                </div>
              </div>
              <div className="mt-8">
                <h4 className="mb-4 font-display text-xs font-bold uppercase tracking-[0.24em] text-[var(--accent)]">
                  Operational Hours
                </h4>
                <p className="text-sm leading-7 text-white/72">
                  Monday to Friday
                  <br />
                  09:00 to 18:00 IST
                </p>
              </div>
              <div className="mt-8 h-48 bg-[linear-gradient(135deg,rgba(2,23,56,0.9),rgba(38,194,137,0.25))]" />
            </article>
          </aside>
        </div>

        <section className="mt-24 grid gap-px bg-white/10 md:grid-cols-2">
          <div className="bg-transparent py-16 pr-12">
            <h3 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white">
              Urgent Fleet Support?
            </h3>
            <p className="mt-4 max-w-xl text-base leading-8 text-white/72">
              We can coordinate guidance for active manufacturing, inspection,
              and technical process issues that need quick review.
            </p>
            <a href={`mailto:${company.contact.email}`} className="cta-link mt-8 text-white">
              Email support desk
            </a>
          </div>
          <div className="bg-transparent py-16 pl-12">
            <h3 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white">
              Partner Introductions
            </h3>
            <p className="mt-4 max-w-xl text-base leading-8 text-white/72">
              Reach out if you want to discuss green field projects, new rolling
              stock programs, or long-term consultancy partnerships.
            </p>
            <a href={`tel:${company.contact.phone.replace(/[^+\d]/g, "")}`} className="cta-link mt-8 text-white">
              Call VISWAMEVA
            </a>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
