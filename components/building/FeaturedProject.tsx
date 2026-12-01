import type { Project } from "@/data/projects";
import { RevealImage } from "@/components/RevealImage";
import { ProjectDetails } from "@/components/building/ProjectDetails";

/** The lead project, shown edge to edge with its story beneath. */
export function FeaturedProject({ project }: { project: Project }) {
  return (
    <article aria-labelledby={`project-${project.slug}`}>
      <RevealImage
        src={project.image}
        alt={project.imageAlt}
        aspect="aspect-[4/3] md:aspect-[21/9]"
        sizes="100vw"
        preload
      />
      <div className="gutter grid gap-6 pt-8 md:grid-cols-12 md:gap-8 md:pt-10">
        <h2
          id={`project-${project.slug}`}
          className="font-display text-5xl font-extrabold leading-[0.9] md:col-span-5 md:text-7xl"
        >
          {project.title}
        </h2>
        <p className="max-w-prose text-xl leading-relaxed md:col-span-4">{project.summary}</p>
        <div className="md:col-span-3">
          <ProjectDetails project={project} />
        </div>
      </div>
    </article>
  );
}
