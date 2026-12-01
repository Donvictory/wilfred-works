import type { Project } from "@/data/projects";
import { RevealImage } from "@/components/RevealImage";
import { ProjectDetails } from "@/components/building/ProjectDetails";

/**
 * Remaining projects two to a row. The right-hand column sits lower so the
 * grid reads as a staggered wall rather than a row of matching cards.
 */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-24">
      {projects.map((project, i) => (
        <li key={project.slug} className={i % 2 === 1 ? "md:translate-y-28" : ""}>
          <article aria-labelledby={`project-${project.slug}`}>
            <RevealImage
              src={project.image}
              alt={project.imageAlt}
              aspect={i % 2 === 0 ? "aspect-[4/3]" : "aspect-[4/5]"}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <h3
              id={`project-${project.slug}`}
              className="mt-5 font-display text-4xl font-bold leading-none"
            >
              {project.title}
            </h3>
            <p className="mt-3 max-w-prose">{project.summary}</p>
            <div className="mt-4">
              <ProjectDetails project={project} />
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
