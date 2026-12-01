export type BookStatus = "writing" | "coming-soon" | "available";

export type Book = {
  slug: string;
  title: string;
  kind: string;
  blurb: string;
  status: BookStatus;
  /** Leave undefined until the book is on sale. */
  price?: number;
  /** Store or download link. The buy button appears only when this is set. */
  buyUrl?: string;
  /** Colours for the typographic placeholder cover. */
  cover: { paper: string; ink: string };
};

// Placeholder titles. Replace with Wilfred's real books as they are confirmed.
// To put a book on sale: set status to "available" and add price and buyUrl.
export const books: Book[] = [
  {
    slug: "mortar-and-memory",
    title: "Mortar and Memory",
    kind: "Essays",
    blurb:
      "Short essays from years on building sites, about the people who carry the blocks and the houses that outlive them.",
    status: "coming-soon",
    cover: { paper: "#2F4A3A", ink: "#E9E2C9" },
  },
  {
    slug: "the-harmattan-room",
    title: "The Harmattan Room",
    kind: "Novel",
    blurb:
      "A family returns to an unfinished house in the north and has one dry season to decide whether to complete it or sell.",
    status: "writing",
    cover: { paper: "#C9A24A", ink: "#2A2416" },
  },
  {
    slug: "small-flames",
    title: "Small Flames",
    kind: "Poems",
    blurb:
      "Poems written by candlelight during power cuts, collected over five years.",
    status: "coming-soon",
    cover: { paper: "#E7E3D6", ink: "#3B2F2A" },
  },
];

export const bookStatusLabel: Record<BookStatus, string> = {
  writing: "Still being written",
  "coming-soon": "Coming soon",
  available: "Available now",
};
