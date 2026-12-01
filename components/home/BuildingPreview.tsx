import Link from "next/link";
import type { Project } from "@/data/projects";
import { RevealImage } from "@/components/RevealImage";
import { ButtonLink } from "@/components/ButtonLink";

export function BuildingPreview({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;
  return (
    <section aria-labelledby="home-building" className="gutter grid gap-10 py-20 md:grid-cols-12 md:py-28">
      <RevealImage
        src={lead.image}
        alt={lead.imageAlt}
        aspect="aspect-[4/3]"
        sizes="(min-width: 768px) 58vw, 100vw"
        className="md:col-span-7"
      />
      <div className="flex flex-col md:col-span-5">
        <h2 id="home-building" className="font-display text-7xl font-extrabold leading-[0.85] md:text-8xl">
          Building
        </h2>
        <p className="mt-6 max-w-md text-xl leading-relaxed text-mortar">
          New homes, renovations and structural work, run on site by Wilfred from the first
          trench to the last coat of paint.
        </p>
        <ul className="mt-8 border-t border-rule">
          {[lead, ...rest.slice(0, 2)].map((p) => (
            <li key={p.slug} className="flex items-baseline justify-between gap-4 border-b border-rule py-3">
              <span className="font-display text-2xl font-semibold">{p.title}</span>
              <span className="shrink-0 text-base text-mortar">{p.location}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href="/building">See all projects</ButtonLink>
          <Link href="/building#quote" className="text-link text-base">
            Request a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
