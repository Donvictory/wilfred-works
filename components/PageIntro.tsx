type Props = {
  title: string;
  children: React.ReactNode;
  /** Optional action shown under the intro text. */
  action?: React.ReactNode;
  tone?: "lime" | "ink";
};

/** Opening block for each trade page: a large title and a short paragraph. */
export function PageIntro({ title, children, action, tone = "lime" }: Props) {
  const ink = tone === "ink";
  return (
    <section
      className={`gutter grid gap-6 pb-12 pt-12 md:grid-cols-12 md:pb-20 md:pt-20 ${
        ink ? "on-ink bg-ink text-lime" : ""
      }`}
    >
      <h1 className="font-display text-[clamp(4rem,12vw,10rem)] font-extrabold leading-[0.85] md:col-span-7">
        {title}
      </h1>
      <div className="max-w-xl self-end md:col-span-5">
        <div className={`text-xl leading-relaxed ${ink ? "text-lime/85" : "text-mortar"}`}>
          {children}
        </div>
        {action && <div className="mt-6">{action}</div>}
      </div>
    </section>
  );
}
