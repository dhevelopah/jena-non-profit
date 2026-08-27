import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import { programs, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Programs",
  description: `The five programs ${site.name} runs to support children across Zimbabwe.`,
};

export default function ProgramsPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/60">
        <div className="container-page py-14 sm:py-20">
          <Eyebrow>Our Programs</Eyebrow>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold text-foreground sm:text-5xl">
            Five programs, one goal: every child thriving.
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            We focus where the need is most urgent and where our involvement makes a measurable
            difference — health, food, school, family support, and community resources.
          </p>
        </div>
      </section>

      {programs.map((program, i) => (
        <section
          key={program.slug}
          id={program.slug}
          className={`scroll-mt-20 section-pad ${i % 2 === 1 ? "bg-muted/60" : ""}`}
        >
          <div className="container-page grid items-center gap-12 lg:grid-cols-2">
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className={i % 2 === 1 ? "lg:order-1" : ""}>
              <span className="font-display text-sm font-bold text-terracotta">
                0{i + 1}
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-foreground">
                {program.title}
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{program.description}</p>
              <div className="mt-6 inline-flex items-baseline gap-2 rounded-xl bg-card px-5 py-4 shadow-sm ring-1 ring-border">
                <span className="font-display text-2xl font-bold text-terracotta">
                  {program.stat.value}
                </span>
                <span className="text-sm text-muted-foreground">{program.stat.label}</span>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section-pad bg-savanna text-white">
        <div className="container-page flex flex-col items-center gap-6 text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Want to fund a specific program?
          </h2>
          <p className="max-w-xl leading-relaxed text-white/80">
            Donors can direct their gift toward any of our five programs. Reach out and we&rsquo;ll
            make sure it goes exactly where you want it to.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/donate"
              className="rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-savanna-dark shadow-lg transition hover:brightness-95"
            >
              Donate Now
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Talk To Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
