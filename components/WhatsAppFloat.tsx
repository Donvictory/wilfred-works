import { whatsappLink } from "@/lib/site";

/** Always-available contact button, bottom right on every page. */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hi Wilfred, I found you through your website.")}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 bg-wax px-4 py-3 text-base font-medium text-ink shadow-[0_6px_20px_-8px_rgba(29,41,34,0.6)] hover:bg-wax-soft md:bottom-6 md:right-6"
    >
      <span
        aria-hidden="true"
        className="block h-2 w-2 rounded-full bg-ink"
      />
      Chat with Wilfred
    </a>
  );
}
