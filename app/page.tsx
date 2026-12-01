import { Hero } from "@/components/Hero";
import { BuildingPreview } from "@/components/home/BuildingPreview";
import { WritingPreview } from "@/components/home/WritingPreview";
import { CandlesPreview } from "@/components/home/CandlesPreview";
import { projects } from "@/data/projects";
import { books } from "@/data/books";
import { candles } from "@/data/candles";
import { site } from "@/lib/site";
import portrait from "@/public/Wilfred pic.png";

export default function HomePage() {
  return (
    <>
      <Hero
        name={site.owner}
        role="Builder, writer, candle maker"
        portrait={portrait}
        lines={[
          { text: "Mortar by day,", href: "/building", note: "Building" },
          { text: "ink by night,", href: "/writing", note: "Writing" },
          { text: "wax in between.", href: "/candles", note: "Candles" },
        ]}
      />

      <section className="gutter grid border-y border-rule py-12 md:grid-cols-12 md:py-16">
        <p className="max-w-[30em] text-2xl leading-snug md:col-span-8 md:col-start-5 md:text-3xl">
          Three trades, one pair of hands. Each one gets the same patience: measure twice, use
          honest materials, and finish the job properly.
        </p>
      </section>

      <BuildingPreview projects={projects} />
      <WritingPreview books={books} />
      <CandlesPreview candles={candles} />
    </>
  );
}
