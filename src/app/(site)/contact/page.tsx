import type { Metadata } from "next";
import { Globe, Mail } from "lucide-react";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { SocialLinks } from "@/components/social-links";

export const metadata: Metadata = { title: "Contact" };

// Placeholder contact details: replace with CONTEXT's real ones.
const DETAILS = [
  { icon: Mail, label: "Email", value: "hello@context.co.ke", href: "mailto:hello@context.co.ke" },
  { icon: Globe, label: "Where", value: "Online, open to creators anywhere" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk" intro="Whether you're a brand with a campaign in mind or a creator with a question, we'd love to hear from you." />
      <section className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <ul data-animate="items" className="space-y-4">
            {DETAILS.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 border-b border-ink/10 pb-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-mist"><Icon className="size-5" aria-hidden="true" /></span>
                <div>
                  <p className="text-sm text-muted">{label}</p>
                  {href ? (
                    <a href={href} className="font-semibold underline-offset-4 hover:underline" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{value}</a>
                  ) : (
                    <p className="font-semibold">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 font-semibold">Follow CONTEXT</p>
          <SocialLinks className="mt-3" />
        </div>
        <div data-animate="fade-up"><ContactForm /></div>
      </section>
    </>
  );
}
