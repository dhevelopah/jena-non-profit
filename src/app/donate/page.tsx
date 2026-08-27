import type { Metadata } from "next";
import Image from "next/image";
import Eyebrow from "@/components/Eyebrow";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Donate",
  description: `Support ${site.name}'s programs for children across Zimbabwe.`,
};

const tiers = [
  { amount: "$15", impact: "Covers a month of school supplies for one child." },
  { amount: "$35", impact: "Provides a food hamper for a family for one month." },
  { amount: "$75", impact: "Funds a child's clinic visits and medicine for a term." },
  { amount: "$150", impact: "Covers a child's school fees for a full term." },
];

export default function DonatePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/donate-hero.webp"
            alt="Children in a village community setting"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-savanna-dark/75" />
        </div>
        <div className="container-page relative flex min-h-[20rem] flex-col justify-end gap-4 py-14">
          <Eyebrow>Donate</Eyebrow>
          <h1 className="max-w-2xl font-display text-4xl font-bold text-white sm:text-5xl">
            Your gift reaches a child directly.
          </h1>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Choose an impact
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Every donation is pooled across our five programs unless you tell us otherwise —
              see an example of what different gift sizes make possible.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {tiers.map((tier) => (
                <div
                  key={tier.amount}
                  className="rounded-2xl border border-border bg-card p-6 transition hover:border-terracotta hover:shadow-md"
                >
                  <div className="font-display text-3xl font-bold text-terracotta">
                    {tier.amount}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {tier.impact}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-dashed border-terracotta/50 bg-terracotta-light/40 p-6">
              <h3 className="font-display text-base font-bold text-terracotta-dark">
                Online giving is being set up
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                Secure card and mobile money checkout isn&rsquo;t connected on this site yet. In
                the meantime, reach out below and we&rsquo;ll personally help you complete your
                gift by bank transfer, EcoCash, or another method that works for you.
              </p>
              <a
                href={`mailto:${site.email}?subject=I'd like to donate`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-dark"
              >
                Email us to donate
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          <aside className="h-fit rounded-3xl bg-savanna p-8 text-white">
            <h3 className="font-display text-xl font-bold">Other ways to give</h3>
            <ul className="mt-5 space-y-4 text-sm text-white/85">
              <li>
                <p className="font-semibold text-white">Monthly giving</p>
                <p className="mt-1 leading-relaxed">
                  Recurring gifts let us plan ahead for consistent care. Ask us about setting one
                  up.
                </p>
              </li>
              <li>
                <p className="font-semibold text-white">Corporate &amp; group giving</p>
                <p className="mt-1 leading-relaxed">
                  We partner with businesses and community groups on matched giving and
                  in-kind donations.
                </p>
              </li>
              <li>
                <p className="font-semibold text-white">In-kind donations</p>
                <p className="mt-1 leading-relaxed">
                  Food, school supplies, and medical items are always welcome — contact us to
                  arrange drop-off.
                </p>
              </li>
            </ul>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-block rounded-full bg-gold px-6 py-3 text-sm font-semibold text-savanna-dark"
            >
              {site.email}
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
