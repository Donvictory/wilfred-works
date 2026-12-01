import type { Project } from "@/data/projects";

/** Where, what and when for a project, as a compact definition list. */
export function ProjectDetails({ project }: { project: Project }) {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-base">
      <dt className="text-mortar">Where</dt>
      <dd>{project.location}</dd>
      <dt className="text-mortar">Work</dt>
      <dd>{project.scope}</dd>
      <dt className="text-mortar">Finished</dt>
      <dd>{project.year}</dd>
    </dl>
  );
}
