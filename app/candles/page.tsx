import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { CandleList } from "@/components/candles/CandleList";
import { candles } from "@/data/candles";

export const metadata: Metadata = {
  title: "Candles",
  description:
    "Hand-poured scented candles by Wilfred Works, from ₦9,000. Order directly on WhatsApp.",
};

export default function CandlesPage() {
  return (
    <div className="on-ink bg-ink text-lime">
      <PageIntro title="Candles" tone="ink">
        <p>
          Poured by hand in small batches. Pick a candle and order it on WhatsApp. Wilfred
          will confirm stock, payment and delivery with you directly.
        </p>
      </PageIntro>
      <div className="gutter pb-28">
        <CandleList candles={candles} />
      </div>
    </div>
  );
}
