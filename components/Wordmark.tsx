import Link from "next/link";
import { site } from "@/lib/site";

/** The stencil wordmark, lettered like a site hoarding. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`font-stencil text-2xl leading-none tracking-wide ${className}`}
    >
      {site.name}
    </Link>
  );
}
