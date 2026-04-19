"use client";

import type { FormEvent } from "react";
import { useState } from "react";

type ContactFormProps = {
  sectors: readonly string[];
};

type SubmitState =
  | { type: "idle"; message: "" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

const initialState: SubmitState = { type: "idle", message: "" };

export function ContactForm({ sectors }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>(initialState);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitState(initialState);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.get("fullName"),
          companyEntity: formData.get("companyEntity"),
          industrySector: formData.get("industrySector"),
          emailAddress: formData.get("emailAddress"),
          inquiryScope: formData.get("inquiryScope"),
        }),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || "Unable to send your inquiry right now.");
      }

      setSubmitState({
        type: "success",
        message: data.message || "Your inquiry has been sent successfully.",
      });
      form.reset();
    } catch (error) {
      setSubmitState({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to send your inquiry right now.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="mt-10 space-y-8" onSubmit={handleSubmit}>
      <div className="grid gap-8 md:grid-cols-2">
        <label className="space-y-2">
          <span className="inline-block px-2 font-display text-xs font-bold uppercase tracking-[0.22em] text-[color:rgba(2,23,56,0.6)]">
            Full Name
          </span>
          <input
            type="text"
            name="fullName"
            required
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
            name="companyEntity"
            required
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
          <select
            name="industrySector"
            required
            defaultValue={sectors[0]}
            className="w-full border-0 border-b-2 border-[color:rgba(2,23,56,0.2)] bg-white/35 px-2 py-4 text-[var(--navy)] outline-none focus:border-[var(--accent)]"
          >
            {sectors.map((sector) => (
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
            name="emailAddress"
            required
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
          name="inquiryScope"
          required
          placeholder="Share your project requirements or consultancy needs..."
          className="w-full resize-none border-0 border-b-2 border-[color:rgba(2,23,56,0.2)] bg-white/35 px-2 py-4 text-[var(--navy)] outline-none placeholder:text-[color:rgba(2,23,56,0.38)] focus:border-[var(--accent)]"
        />
      </label>
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 inline-flex items-center gap-4 bg-[var(--accent)] px-10 py-5 font-display text-sm font-black uppercase tracking-[0.24em] text-[var(--navy)] hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "Sending Inquiry..." : "Initialize Consultation"}
        <span aria-hidden>&rarr;</span>
      </button>
      {submitState.type !== "idle" ? (
        <p
          className={`text-sm leading-7 ${
            submitState.type === "success"
              ? "text-[color:rgba(14,97,0,0.92)]"
              : "text-[color:rgba(160,20,20,0.92)]"
          }`}
        >
          {submitState.message}
        </p>
      ) : null}
    </form>
  );
}
