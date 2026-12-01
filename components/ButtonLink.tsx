import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "ink" | "wax" | "outline";
  /** Opens in a new tab. Use for WhatsApp and other outside links. */
  external?: boolean;
  className?: string;
};

const styles = {
  ink: "bg-ink text-lime hover:bg-ink-soft",
  wax: "bg-wax text-ink hover:bg-wax-soft",
  outline: "border border-current hover:bg-ink hover:text-lime",
};

export function ButtonLink({ href, children, variant = "ink", external, className = "" }: Props) {
  const cls = `inline-block px-5 py-3 text-base font-medium ${styles[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
