import { placeholder } from "@/lib/site";

export type Candle = {
  slug: string;
  name: string;
  notes: string[];
  description: string;
  size: string;
  burnTime: string;
  price: number;
  image: string;
  imageAlt: string;
};

// Placeholder range. Update names, scents and prices with Wilfred's real stock.
export const candles: Candle[] = [
  {
    slug: "after-rain",
    name: "After Rain",
    notes: ["Wet earth", "Vetiver", "Lime peel"],
    description:
      "The smell of red soil after the first storm of the season. Fresh and green, never sweet.",
    size: "200 g jar",
    burnTime: "About 40 hours",
    price: 12000,
    image: placeholder("photo-1572726729207-a78d6feb18d7"),
    imageAlt: "Two amber glass candle jars lit on a wooden table",
  },
  {
    slug: "shea-and-smoke",
    name: "Shea and Smoke",
    notes: ["Shea butter", "Smoked wood", "Vanilla"],
    description:
      "Warm and soft, like a room at the end of the evening when the fire has burned low.",
    size: "250 g jar",
    burnTime: "About 50 hours",
    price: 15000,
    image: placeholder("photo-1602874801007-bd458bb1b8b6"),
    imageAlt: "Lit candle in a glass jar beside a small plant and fairy lights",
  },
  {
    slug: "workshop",
    name: "Workshop",
    notes: ["Cedar shavings", "Leather", "Black pepper"],
    description:
      "Made for the builder's side of the house. Dry timber and a little spice.",
    size: "250 g jar",
    burnTime: "About 50 hours",
    price: 15000,
    image: placeholder("photo-1603006905003-be475563bc59"),
    imageAlt: "Candle burning in a glass jar on a soft rug in a dim room",
  },
  {
    slug: "zobo",
    name: "Zobo",
    notes: ["Hibiscus", "Ginger", "Clove"],
    description:
      "Bright and spiced, after the hibiscus drink sold cold on every corner.",
    size: "200 g jar",
    burnTime: "About 40 hours",
    price: 12000,
    image: placeholder("photo-1570823635306-250abb06d4b3"),
    imageAlt: "Hands holding a lit candle in a glass beside a window",
  },
  {
    slug: "pillar-set",
    name: "Plain pillars",
    notes: ["Unscented"],
    description:
      "Three plain pillar candles in natural wax, for the dinner table, power cuts and quiet evenings.",
    size: "Set of three",
    burnTime: "About 30 hours each",
    price: 9000,
    image: placeholder("photo-1601479604588-68d9e6d386b5"),
    imageAlt: "Group of lit pillar candles on a table with dried leaves",
  },
];
