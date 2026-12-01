import type { Candle } from "@/data/candles";
import { RevealImage } from "@/components/RevealImage";
import { ButtonLink } from "@/components/ButtonLink";
import { formatNaira } from "@/lib/site";

export function CandlesPreview({ candles }: { candles: Candle[] }) {
  const [lead] = candles;
  return (
    <section aria-labelledby="home-candles" className="on-ink bg-ink text-lime">
      <div className="gutter grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <div className="order-2 md:order-1 md:col-span-5">
          <h2 id="home-candles" className="font-display text-7xl font-extrabold leading-[0.85] text-wax md:text-8xl">
            Candles
          </h2>
          <p className="mt-6 max-w-md text-xl leading-relaxed text-lime/80">
            Poured by hand in small batches, with scents taken from Nigerian kitchens, markets
            and weather.
          </p>
          <ul className="mt-8 border-t border-lime/20">
            {candles.map((c) => (
              <li key={c.slug} className="flex items-baseline justify-between gap-4 border-b border-lime/20 py-3">
                <span>
                  <span className="font-display text-2xl font-semibold">{c.name}</span>
                  <span className="ml-3 hidden text-base italic text-lime/65 sm:inline">
                    {c.notes.join(", ")}
                  </span>
                </span>
                <span className="shrink-0 text-base">{formatNaira(c.price)}</span>
              </li>
            ))}
          </ul>
          <ButtonLink href="/candles" variant="wax" className="mt-8">
            Choose a candle
          </ButtonLink>
        </div>
        <RevealImage
          src={lead.image}
          alt={lead.imageAlt}
          aspect="aspect-[4/5]"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="order-1 md:order-2 md:col-span-6 md:col-start-7"
        />
      </div>
    </section>
  );
}
