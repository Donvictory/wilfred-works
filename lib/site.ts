export const site = {
  name: "Wilfred Works",
  owner: "Wilfred",
  // International format for wa.me links (Nigeria +234, leading 0 dropped).
  whatsapp: "2347031885694",
  whatsappDisplay: "0703 188 5694",
  // Placeholder: confirm where Wilfred is based.
  location: "Kogi State, Nigeria",
  description:
    "Wilfred builds homes, writes books and makes scented candles by hand in Kogi State.",
};

export const nav = [
  { href: "/building", label: "Building" },
  { href: "/writing", label: "Writing" },
  { href: "/candles", label: "Candles" },
] as const;

/** Builds a WhatsApp chat link, optionally with a prefilled message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

/** Unsplash placeholder URL. Swap for a local /public path when real photos arrive. */
export function placeholder(id: string) {
  // Ask Unsplash for a web-sized original; full-size files time out the optimiser.
  return `https://images.unsplash.com/${id}?w=2000&q=80&auto=format`;
}
