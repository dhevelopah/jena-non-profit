import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-savanna-dark text-white/90">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta text-base font-bold text-white">
              J
            </span>
            <span className="font-display text-lg font-semibold text-white">{site.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            {site.description}
          </p>
          <div className="mt-5 flex gap-3">
            {Object.entries(site.socials).map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-medium uppercase transition hover:bg-terracotta"
                aria-label={name}
              >
                {name[0]}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white/60">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/80 transition hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/donate" className="text-white/80 transition hover:text-gold">
                Donate
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white/60">Contact</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            <li>{site.address}</li>
            <li>
              <a href={`tel:${site.phone}`} className="hover:text-gold">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-gold">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. A registered non-profit trust.
          </p>
          <p>
            Photos courtesy of contributors on{" "}
            <a
              href="https://commons.wikimedia.org"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-gold"
            >
              Wikimedia Commons
            </a>
            , used under free licenses.
          </p>
        </div>
      </div>
    </footer>
  );
}
