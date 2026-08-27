import type { Metadata } from "next";
import Eyebrow from "@/components/Eyebrow";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name}.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/60">
        <div className="container-page py-14 sm:py-20">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold text-foreground sm:text-5xl">
            We&rsquo;d love to hear from you
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            Questions about our programs, partnership ideas, or ways to give — reach out any
            time.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-8">
            <div>
              <h3 className="font-display text-lg font-bold text-foreground">Address</h3>
              <p className="mt-2 text-muted-foreground">{site.address}</p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-foreground">Phone</h3>
              <a href={`tel:${site.phone}`} className="mt-2 block text-terracotta">
                {site.phone}
              </a>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-foreground">Email</h3>
              <a href={`mailto:${site.email}`} className="mt-2 block text-terracotta">
                {site.email}
              </a>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-foreground">Office Hours</h3>
              <p className="mt-2 text-muted-foreground">Monday – Friday, 8:00 AM – 4:30 PM CAT</p>
            </div>
          </div>

          <form
            className="space-y-5 rounded-3xl border border-border bg-card p-8"
            action={`mailto:${site.email}`}
            method="POST"
            encType="text/plain"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="mt-1.5 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-terracotta"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-1.5 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-terracotta"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="text-sm font-medium text-foreground">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                className="mt-1.5 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-terracotta"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium text-foreground">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="mt-1.5 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-terracotta"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-terracotta px-7 py-3 text-sm font-semibold text-white transition hover:bg-terracotta-dark"
            >
              Send Message
            </button>
            <p className="text-xs text-muted-foreground">
              This form opens your email client. Connect a form service (e.g. Resend) for
              in-page submission when you&rsquo;re ready to go live.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
