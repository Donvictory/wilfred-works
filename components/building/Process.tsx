import { process } from "@/data/projects";

/** How a job runs, in order. Numbered because it is a real sequence. */
export function Process() {
  return (
    <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {process.map((p, i) => (
        <li key={p.step} className="border-t border-lime/20 pt-6">
          <span className="font-display text-6xl font-extrabold leading-none text-wax">
            {i + 1}
          </span>
          <h3 className="mt-3 font-display text-3xl font-bold leading-none">{p.step}</h3>
          <p className="mt-3 max-w-xs text-base leading-relaxed text-lime/75">{p.detail}</p>
        </li>
      ))}
    </ol>
  );
}
