import type { Book } from "@/data/books";
import { site } from "@/lib/site";

/**
 * Typographic stand-in cover, drawn from the book's title and colours.
 * Replace with a next/image cover once real artwork exists.
 */
export function BookCover({ book, className = "" }: { book: Book; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Cover of ${book.title}`}
      className={`relative flex aspect-[2/3] flex-col justify-between p-[9%] shadow-[0_18px_30px_-18px_rgba(29,41,34,0.7)] ${className}`}
      style={{ backgroundColor: book.cover.paper, color: book.cover.ink }}
    >
      {/* Spine shadow */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[5%] bg-black/15"
      />
      <span className="font-body text-[0.7em] italic opacity-80">{book.kind}</span>
      <span className="font-display text-[1.9em] font-extrabold leading-[0.9]">
        {book.title}
      </span>
      <span className="font-body text-[0.75em]">{site.owner}</span>
    </div>
  );
}
