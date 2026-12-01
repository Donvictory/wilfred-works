import { placeholder } from "@/lib/site";

export type Project = {
  slug: string;
  title: string;
  location: string;
  year: number;
  scope: string;
  summary: string;
  image: string;
  imageAlt: string;
};

// Placeholder projects. Replace text and images with Wilfred's real work.
export const projects: Project[] = [
  {
    slug: "lokoja-duplex",
    title: "Four-bedroom duplex",
    location: "Lokoja, Kogi",
    year: 2025,
    scope: "Full build, foundation to finishing",
    summary:
      "A family home on a narrow plot, with a timber-clad upper floor and a garden that runs the length of the house.",
    image: placeholder("photo-1600585154340-be6161a56a0c"),
    imageAlt: "Two-storey modern house at dusk with lit windows and a lawn",
  },
  {
    slug: "lokoja-renovation",
    title: "Living room renovation",
    location: "Lokoja, Kogi",
    year: 2024,
    scope: "Interior remodel",
    summary:
      "Walls taken down to open the kitchen into the living room, new flooring throughout and a feature wall in walnut.",
    image: placeholder("photo-1600607687939-ce8a6c25118c"),
    imageAlt: "Open-plan living room with grey sofa and timber feature wall",
  },
  {
    slug: "kabba-bungalow",
    title: "Bungalow with pool",
    location: "Kabba, Kogi",
    year: 2024,
    scope: "Full build",
    summary:
      "A single-level home built around a pool terrace, finished in white render to keep the rooms cool.",
    image: placeholder("photo-1512917774080-9991f1c4c750"),
    imageAlt: "White single-storey house beside a swimming pool and palm trees",
  },
  {
    slug: "okene-frame",
    title: "Office block frame",
    location: "Okene, Kogi",
    year: 2023,
    scope: "Structural works",
    summary:
      "Reinforced concrete frame for a three-floor office block, delivered two weeks ahead of the agreed schedule.",
    image: placeholder("photo-1504307651254-35680f356dfd"),
    imageAlt: "Workers in hard hats laying reinforcement bars on a concrete slab",
  },
  {
    slug: "abuja-loft",
    title: "Timber loft conversion",
    location: "Abuja, FCT",
    year: 2023,
    scope: "Carpentry and interior",
    summary:
      "An A-frame roof space turned into a bright living area, with exposed beams and a new staircase.",
    image: placeholder("photo-1590725140246-20acdee442be"),
    imageAlt: "Bright A-frame loft interior with exposed timber beams",
  },
];

// Placeholder services and process. Confirm with Wilfred how he actually works.
export const services = [
  {
    name: "New builds",
    detail: "Bungalows, duplexes and small commercial buildings, from bare land to keys.",
  },
  {
    name: "Renovations",
    detail: "Opening up rooms, new floors, kitchens and bathrooms in lived-in homes.",
  },
  {
    name: "Structural works",
    detail: "Foundations, columns, slabs and concrete frames for other contractors.",
  },
  {
    name: "Carpentry and finishing",
    detail: "Roofing, staircases, doors and the timber details that finish a room.",
  },
];

export const process = [
  {
    step: "Site visit",
    detail: "Wilfred comes to see the plot or the rooms and talks through what you want.",
  },
  {
    step: "Written quote",
    detail: "You get a costed breakdown of materials, labour and a realistic timeline.",
  },
  {
    step: "The build",
    detail: "Work starts on an agreed date, with progress photos sent on WhatsApp each week.",
  },
  {
    step: "Handover",
    detail: "A final walk-through together, and any snags fixed before the last payment.",
  },
];

export const projectTypes = [
  "New build",
  "Renovation",
  "Extension",
  "Structural works",
  "Interior finishing",
  "Something else",
];

export const budgetRanges = [
  "Under ₦5 million",
  "₦5 to 20 million",
  "₦20 to 50 million",
  "Over ₦50 million",
  "Not sure yet",
];
