import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.name}'s mission, story, and values.`,
};

const values = [
  {
    title: "Community-led",
    text: "We hire, train, and partner locally. Solutions designed with communities last longer than those imposed from outside.",
  },
  {
    title: "Transparent",
    text: "Donors and partners can see where money goes. We report on outcomes, not just activity.",
  },
  {
    title: "Child-first",
    text: "Every program decision is weighed against one question: does this materially improve a child's life?",
  },
  {
    title: "Dignity-centered",
    text: "We support families in ways that respect their agency and privacy — never as a spectacle.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/about-team.webp"
            alt="Children gathered together for a group photo"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-savanna-dark/70" />
        </div>
        <div className="container-page relative flex min-h-[22rem] flex-col justify-end gap-4 py-14">
          <Eyebrow>About Us</Eyebrow>
          <h1 className="max-w-2xl font-display text-4xl font-bold text-white sm:text-5xl">
            Built by the community, for the community.
          </h1>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold text-foreground">
              Why we started
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                {site.shortName} began with a simple observation: the biggest threats to a
                child&rsquo;s future in many Zimbabwean communities aren&rsquo;t exotic — they
                are missed vaccinations, empty plates, unpaid school fees, and families stretched
                past their limits after illness or loss.
              </p>
              <p>
                None of those problems are unsolvable. They just require people showing up
                consistently, coordinating with local clinics and schools, and following through
                on the unglamorous work of case management — the phone calls, the transport
                arranged, the hamper delivered on time.
              </p>
              <p>
                Today we work across health, nutrition, education, family care, and community
                outreach — five programs built around one goal: giving every child we reach a
                real, fair shot.
              </p>
            </div>
            <Link
              href="/programs"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta"
            >
              See how we work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl lg:aspect-auto lg:h-full">
            <Image
              src="/images/donate-hero.webp"
              alt="Children in a village community setting"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section-pad bg-muted/60">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>What We Believe</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold text-foreground sm:text-4xl">
              Our values
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-border bg-card p-7">
                <h3 className="font-display text-lg font-bold text-foreground">{value.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted-foreground">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid items-center gap-10 rounded-3xl bg-savanna p-10 text-white sm:p-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Governance &amp; accountability
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/80">
              {site.shortName} is overseen by a volunteer board of trustees and publishes an
              annual report on program outcomes and finances. We welcome questions from donors
              and partners about how funds are used.
            </p>
          </div>
          <Link
            href="/contact"
            className="justify-self-start rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-savanna-dark shadow-lg transition hover:brightness-95 lg:justify-self-end"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </>
  );
}
