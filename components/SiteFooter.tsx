import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { nav, site, whatsappLink } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="on-ink gutter bg-ink pb-24 pt-16 text-lime md:pb-16">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <Wordmark className="text-4xl text-wax" />
          <p className="mt-4 max-w-sm text-lime/80">
            Houses, books and candles, all made by the same pair of hands in{" "}
            {site.location.split(",")[0]}.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="text-lime/80">WhatsApp</p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link text-xl"
          >
            {site.whatsappDisplay}
          </a>
          <p className="mt-4 text-lime/80">{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
