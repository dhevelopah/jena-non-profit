import type { Metadata } from "next";
import Image from "next/image";
import Eyebrow from "@/components/Eyebrow";
import { galleryImages, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Photos from ${site.name}'s programs and communities.`,
};

export default function GalleryPage() {
  return (
    <>
      <section className="border-b border-border bg-muted/60">
        <div className="container-page py-14 sm:py-20">
          <Eyebrow>Gallery</Eyebrow>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold text-foreground sm:text-5xl">
            Moments from our communities
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            A glimpse of the children, families, and everyday life behind our programs.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page">
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            {galleryImages.map((img) => (
              <div
                key={img.src}
                className="group relative overflow-hidden rounded-2xl break-inside-avoid"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={800}
                  height={800}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100">
                  <p className="p-4 text-sm text-white">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
