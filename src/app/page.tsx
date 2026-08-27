import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import StatGrid from "@/components/StatGrid";
import ProgramCard from "@/components/ProgramCard";
import { galleryImages, impactStats, programs, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-children.webp"
            alt="Children playing together outdoors in Zimbabwe"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-savanna-dark/90 via-savanna-dark/60 to-savanna-dark/30" />
        </div>
        <div className="container-page relative flex min-h-[36rem] flex-col justify-end gap-6 py-16 sm:min-h-[40rem]">
          <Eyebrow>Zimbabwe · Registered Non-Profit Trust</Eyebrow>
          <h1 className="max-w-2xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
            {site.tagline}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            {site.description}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/donate"
              className="rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-terracotta-dark sm:text-base"
            >
              Give Today
            </Link>
            <Link
              href="/programs"
              className="rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:text-base"
            >
              See Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Impact stats */}
      <section className="border-b border-border bg-card">
        <div className="container-page py-12">
          <StatGrid stats={impactStats} />
          <p className="mt-6 text-center text-xs text-muted-foreground">
            Figures shown are illustrative placeholders — update with your organization&rsquo;s
            verified annual data.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section-pad">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
            <Image
              src="/images/hero-classroom.webp"
              alt="A pupil writing on the blackboard in a renovated classroom"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <Eyebrow>Our Mission</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold text-foreground sm:text-4xl">
              Every child deserves the chance to grow up healthy, educated, and loved.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              {site.shortName} works directly with families, clinics, and schools across
              Zimbabwe to close the gaps that put vulnerable children at risk — from a missed
              vaccination to an empty plate to a school fee a family can&rsquo;t afford. We
              believe lasting change happens at the community level, so we hire and train
              locally, and we measure ourselves by outcomes for real children, not activity for
              its own sake.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta"
            >
              Read our story
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="section-pad bg-muted/60">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>What We Do</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold text-foreground sm:text-4xl">
              Five ways we show up for children
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Each program is built around one goal: removing the barriers that keep a child
              from thriving.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* Story / testimonial */}
      <section className="section-pad">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <Eyebrow>Impact Story</Eyebrow>
            <blockquote className="mt-4 font-display text-2xl font-medium leading-snug text-foreground sm:text-3xl">
              &ldquo;When my grandson got sick, I didn&rsquo;t know where to turn. The team
              helped us get him to clinic, and now he&rsquo;s back at school with his
              friends.&rdquo;
            </blockquote>
            <p className="mt-5 text-sm font-semibold text-muted-foreground">
              — A grandmother and caregiver, Mashonaland
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Illustrative story composed for this site — replace with a real, consented
              testimonial before publishing.
            </p>
          </div>
          <div className="order-1 grid grid-cols-2 gap-4 lg:order-2">
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Image src={galleryImages[0].src} alt={galleryImages[0].alt} fill sizes="25vw" className="object-cover" />
            </div>
            <div className="relative mt-8 aspect-square overflow-hidden rounded-2xl">
              <Image src={galleryImages[1].src} alt={galleryImages[1].alt} fill sizes="25vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Image src={galleryImages[4].src} alt={galleryImages[4].alt} fill sizes="25vw" className="object-cover" />
            </div>
            <div className="relative mt-8 aspect-square overflow-hidden rounded-2xl">
              <Image src={galleryImages[3].src} alt={galleryImages[3].alt} fill sizes="25vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-savanna text-white">
        <div className="container-page flex flex-col items-center gap-6 text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Your gift changes a child&rsquo;s story.
          </h2>
          <p className="max-w-xl leading-relaxed text-white/80">
            Whether it&rsquo;s a one-time gift or a monthly commitment, every donation goes
            directly toward health, food, school, and family support for a child in Zimbabwe.
          </p>
          <Link
            href="/donate"
            className="rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-savanna-dark shadow-lg transition hover:brightness-95 sm:text-base"
          >
            Donate Now
          </Link>
        </div>
      </section>
    </>
  );
}
