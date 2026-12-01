import { services } from "@/data/projects";

/** What Wilfred takes on, as a plain two-column definition list. */
export function Services() {
  return (
    <dl className="grid gap-x-8 border-t border-rule sm:grid-cols-2">
      {services.map((s) => (
        <div key={s.name} className="border-b border-rule py-5">
          <dt className="font-display text-2xl font-bold leading-tight">{s.name}</dt>
          <dd className="mt-1 text-base leading-relaxed text-mortar">{s.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
