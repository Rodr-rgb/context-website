"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

// Frontend-only for now: submissions will be emailed/stored once the backend is connected.
export function ContactForm({ variant = "general" }: { variant?: "general" | "company" }) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="py-10 text-center" role="status">
        <CheckCircle2 className="mx-auto size-12 text-ink" aria-hidden="true" />
        <p className="mt-4 font-display text-2xl font-bold">Thanks, we&apos;ve got it</p>
        <p className="mt-2 text-muted">The CONTEXT team will get back to you soon.</p>
      </div>
    );
  }

  return (
    <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <div>
        <label htmlFor="cf-name" className="field-label">Full name <span className="text-muted">*</span></label>
        <input id="cf-name" name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor="cf-email" className="field-label">Email <span className="text-muted">*</span></label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" className="field" />
      </div>
      <div>
        <label htmlFor="cf-phone" className="field-label">Phone / WhatsApp <span className="text-muted">*</span></label>
        <input id="cf-phone" name="phone" type="tel" required autoComplete="tel" placeholder="Include your country code" className="field" />
      </div>
      {variant === "company" ? (
        <div>
          <label htmlFor="cf-company" className="field-label">Company <span className="text-muted">*</span></label>
          <input id="cf-company" name="company" required autoComplete="organization" className="field" />
        </div>
      ) : (
        <div>
          <label htmlFor="cf-topic" className="field-label">I am a… <span className="text-muted">*</span></label>
          <select id="cf-topic" name="topic" required className="field cursor-pointer" defaultValue="">
            <option value="" disabled>Choose one</option>
            <option>Company or brand</option>
            <option>Content creator</option>
            <option>Agency</option>
            <option>Other</option>
          </select>
        </div>
      )}
      {variant === "company" && (
        <>
          <div className="sm:col-span-2">
            <label htmlFor="cf-service" className="field-label">What kind of creator are you looking for?</label>
            <select id="cf-service" name="service" className="field cursor-pointer">
              <option>UGC creator</option>
              <option>Influencer partnership</option>
              <option>Long-term brand collaboration</option>
              <option>Creative talent (editor, photographer, social media manager)</option>
              <option>Not sure yet</option>
            </select>
          </div>
        </>
      )}
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className="field-label">Message <span className="text-muted">*</span></label>
        <textarea id="cf-message" name="message" required rows={5} className="field" />
      </div>
      <label className="flex gap-3 text-sm text-muted sm:col-span-2">
        <input type="checkbox" required className="mt-0.5 size-5 shrink-0 accent-ink" />
        I agree to CONTEXT storing these details to respond to my enquiry.
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn-dark w-full sm:w-auto">Send message</button>
      </div>
    </form>
  );
}
