import { whatsappLink } from "@/lib/site";

/** Always-available contact button, bottom right on every page. */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hi Wilfred, I found you through your website.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Wilfred on WhatsApp"
      className="fixed bottom-3 right-3 z-40 flex items-center gap-2 bg-wax px-3 py-2 text-sm font-medium text-ink shadow-[0_6px_20px_-8px_rgba(29,41,34,0.6)] hover:bg-wax-soft sm:bottom-4 sm:right-4 sm:px-4 sm:py-3 sm:text-base md:bottom-6 md:right-6"
    >
      <span aria-hidden="true" className="block h-2 w-2 rounded-full bg-ink" />
      <span className="sm:hidden">WhatsApp</span>
      <span className="hidden sm:inline">Chat with Wilfred</span>
    </a>
  );
}
