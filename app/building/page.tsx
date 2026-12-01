import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Services } from "@/components/building/Services";
import { FeaturedProject } from "@/components/building/FeaturedProject";
import { ProjectGrid } from "@/components/building/ProjectGrid";
import { Process } from "@/components/building/Process";
import { QuoteForm } from "@/components/building/QuoteForm";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Building",
  description:
    "New homes, renovations and structural works by Wilfred in Kogi State. See recent projects and request a quote on WhatsApp.",
};

export default function BuildingPage() {
  const [featured, ...rest] = projects;

  return (
    <>
      {/* Intro: what he does, and the way in */}
      <section className="gutter grid gap-10 pb-14 pt-12 md:grid-cols-12 md:gap-8 md:pb-20 md:pt-20">
        <div className="md:col-span-5">
          <h1 className="font-display text-[clamp(4rem,11vw,9.5rem)] font-extrabold leading-[0.85]">
            Building
          </h1>
          <p className="mt-6 max-w-md text-xl leading-relaxed text-mortar">
            Wilfred runs every job himself, from setting out the foundation to handing over the
            keys.
          </p>
          <ButtonLink href="#quote" className="mt-8">
            Request a quote
          </ButtonLink>
        </div>
        <div className="self-end md:col-span-7 md:col-start-6">
          <Services />
        </div>
      </section>

      <FeaturedProject project={featured} />

      <section aria-labelledby="more-work" className="gutter pb-20 pt-20 md:pb-56 md:pt-32">
        <h2 id="more-work" className="mb-10 font-display text-5xl font-extrabold leading-none md:mb-14 md:text-6xl">
          More recent work
        </h2>
        <ProjectGrid projects={rest} />
      </section>

      <section aria-labelledby="process-title" className="on-ink bg-ink text-lime">
        <div className="gutter py-20 md:py-24">
          <h2 id="process-title" className="mb-10 font-display text-5xl font-extrabold leading-none md:mb-14 md:text-6xl">
            How a job runs
          </h2>
          <Process />
        </div>
      </section>

      <section id="quote" aria-labelledby="quote-title" className="scroll-mt-6 bg-paper">
        <div className="gutter grid gap-10 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-4">
            <h2 id="quote-title" className="font-display text-6xl font-extrabold leading-[0.85] md:text-7xl">
              Request a quote
            </h2>
            <p className="mt-6 max-w-sm text-xl leading-relaxed text-mortar">
              Tell Wilfred what you have in mind. He usually replies within a day to arrange a
              site visit.
            </p>
          </div>
          <div className="md:col-span-8">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
