import { bookStatusLabel, type Book } from "@/data/books";
import { BookCover } from "@/components/BookCover";
import { ButtonLink } from "@/components/ButtonLink";
import { formatNaira, whatsappLink } from "@/lib/site";

/** One row per book. The buy button appears only once a price and link exist. */
export function BookList({ books }: { books: Book[] }) {
  return (
    <ul className="gutter border-t border-rule">
      {books.map((book) => {
        const forSale = book.status === "available" && book.price && book.buyUrl;
        return (
          <li
            key={book.slug}
            className="grid gap-8 border-b border-rule py-12 md:grid-cols-12 md:py-16"
          >
            <BookCover
              book={book}
              className="w-44 text-[13px] md:col-span-3 md:w-full md:max-w-60 md:text-base"
            />
            <div className="md:col-span-7 md:col-start-5">
              <p className="text-mortar">
                {book.kind}, {bookStatusLabel[book.status].toLowerCase()}
              </p>
              <h2 className="mt-2 font-body text-5xl font-medium italic leading-[1.05] md:text-6xl">
                {book.title}
              </h2>
              <p className="mt-6 max-w-[34em] text-xl leading-relaxed">{book.blurb}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {forSale ? (
                  <ButtonLink href={book.buyUrl!} external variant="wax">
                    Buy for {formatNaira(book.price!)}
                  </ButtonLink>
                ) : (
                  <ButtonLink
                    href={whatsappLink(
                      `Hi Wilfred, please let me know when "${book.title}" is ready.`,
                    )}
                    external
                    variant="outline"
                  >
                    Ask to hear when it&rsquo;s out
                  </ButtonLink>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
