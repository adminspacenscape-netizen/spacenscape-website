"use client";

import { useId, useState, type FormEvent } from "react";
import { site, whatsappLink } from "@/lib/site";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Select } from "@/components/ui/Select";

const services = ["Design & build a house", "Architecture / 3D elevation only", "Interior design", "Renovation", "Commercial / hospitality", "Not sure yet"];
const budgets = ["Under ₹10 L", "₹10–25 L", "₹25–50 L", "₹50 L – 1 Cr", "Above ₹1 Cr"];

type Status = { kind: "idle" } | { kind: "error"; message: string } | { kind: "sent"; text: string };

/**
 * Lead form built for how Indian homeowners reach studios: it hands the enquiry to
 * WhatsApp (pre-filled), with email as a fallback. No backend is needed. To also store
 * leads, POST the same fields to a route handler or form service in onSubmit.
 */
export function EnquiryForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const phone = get("phone").replace(/[^\d+]/g, "");
    if (!get("name")) return setStatus({ kind: "error", message: "Please tell us your name." });
    if (phone.replace(/\D/g, "").length < 10) return setStatus({ kind: "error", message: "Please enter a valid 10-digit phone number." });

    const lines = [
      "Hi Space N Scape, I'd like a free consultation.",
      "",
      `Name: ${get("name")}`,
      `Phone: ${phone}`,
      get("email") && `Email: ${get("email")}`,
      `Looking for: ${get("service")}`,
      get("location") && `Location: ${get("location")}`,
      get("size") && `Plot / home size: ${get("size")}`,
      get("budget") && `Budget: ${get("budget")}`,
      get("message") && `\n${get("message")}`,
    ].filter(Boolean);
    const text = lines.join("\n");
    window.open(whatsappLink(text), "_blank", "noopener");
    setStatus({ kind: "sent", text });
  }

  if (status.kind === "sent") {
    return (
      <div className="rounded-2xl bg-ink p-8 text-paper sm:p-12" role="status">
        <p className="display text-4xl">Thank you!</p>
        <p className="mt-4 max-w-md leading-relaxed text-paper/70">
          WhatsApp should have opened with your details. Just press send and we&apos;ll reply shortly. Didn&apos;t open?
        </p>
        <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
          <a href={whatsappLink(status.text)} target="_blank" rel="noopener" className="rounded-full bg-paper px-6 py-3.5 text-ink">
            Open WhatsApp again
          </a>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Consultation request")}&body=${encodeURIComponent(status.text)}`}
            className="rounded-full border border-paper/30 px-6 py-3.5"
          >
            Send by email instead
          </a>
        </div>
      </div>
    );
  }

  const field =
    "mt-2 w-full rounded-xl border border-ink/15 bg-paper px-4 py-3.5 text-base outline-none transition-[border-color,box-shadow] focus:border-ink/35 focus:ring-4 focus:ring-ink/[0.06] focus-visible:outline-none";
  const label = "block text-sm font-medium";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor={`${id}-name`} className={label}>
          Name *
        </label>
        <input id={`${id}-name`} name="name" autoComplete="name" required className={field} />
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className={label}>
          Phone / WhatsApp *
        </label>
        <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="+91" className={field} />
      </div>
      <div>
        <label htmlFor={`${id}-email`} className={label}>
          Email
        </label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor={`${id}-service`} className={label}>
          I&apos;m looking for
        </label>
        <Select
          id={`${id}-service`}
          name="service"
          defaultValue={services[0]}
          options={services.map((s) => ({ value: s, label: s }))}
          className={field}
        />
      </div>
      <div>
        <label htmlFor={`${id}-location`} className={label}>
          Site / flat location
        </label>
        <input id={`${id}-location`} name="location" placeholder="e.g. Uttarahalli, Bengaluru" className={field} />
      </div>
      <div>
        <label htmlFor={`${id}-size`} className={label}>
          Plot size or BHK
        </label>
        <input id={`${id}-size`} name="size" placeholder="e.g. 30×40 site, or 3BHK flat" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-budget`} className={label}>
          Approximate budget
        </label>
        <Select
          id={`${id}-budget`}
          name="budget"
          defaultValue=""
          options={[{ value: "", label: "Prefer not to say" }, ...budgets.map((b) => ({ value: b, label: b }))]}
          className={field}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-message`} className={label}>
          Tell us about your project
        </label>
        <textarea id={`${id}-message`} name="message" rows={4} className={field} />
      </div>
      {status.kind === "error" && (
        <p role="alert" className="text-sm font-medium text-accent sm:col-span-2">
          {status.message}
        </p>
      )}
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">We reply within one working day. Your details are only used to contact you.</p>
        <button type="submit" className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent-deep px-8 py-4 text-sm font-semibold text-white transition-colors duration-500 hover:bg-[#a82231]">
          Send enquiry
          <ArrowRightIcon aria-hidden className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  );
}
