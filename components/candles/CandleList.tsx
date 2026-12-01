import type { Candle } from "@/data/candles";
import { RevealImage } from "@/components/RevealImage";
import { ButtonLink } from "@/components/ButtonLink";
import { formatNaira, whatsappLink } from "@/lib/site";

/** The candle range on a dark ground, two to a row, each with its own order link. */
export function CandleList({ candles }: { candles: Candle[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-20 md:grid-cols-2">
      {candles.map((candle, i) => (
        <li key={candle.slug} className={i % 2 === 1 ? "md:mt-32" : ""}>
          <RevealImage
            src={candle.image}
            alt={candle.imageAlt}
            aspect="aspect-[4/5]"
            sizes="(min-width: 768px) 50vw, 100vw"
            preload={i === 0}
          />
          <div className="mt-6 flex items-baseline justify-between gap-4">
            <h2 className="font-display text-5xl font-bold leading-none">{candle.name}</h2>
            <p className="shrink-0 text-2xl text-wax">{formatNaira(candle.price)}</p>
          </div>
          <p className="mt-3 italic text-lime/80">{candle.notes.join(", ")}</p>
          <p className="mt-4 max-w-prose">{candle.description}</p>
          <p className="mt-4 text-base text-lime/70">
            {candle.size}. {candle.burnTime}.
          </p>
          <ButtonLink
            href={whatsappLink(
              `Hi Wilfred, I'd like to order the ${candle.name} candle (${formatNaira(candle.price)}).`,
            )}
            external
            variant="wax"
            className="mt-6"
          >
            Order on WhatsApp
          </ButtonLink>
        </li>
      ))}
    </ul>
  );
}
