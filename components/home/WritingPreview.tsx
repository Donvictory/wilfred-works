import Link from "next/link";
import { bookStatusLabel, type Book } from "@/data/books";
import { BookCover } from "@/components/BookCover";

/** Books stand in a slightly uneven row, like they would on a real shelf. */
export function WritingPreview({ books }: { books: Book[] }) {
  const tilts = ["-rotate-2", "rotate-1", "-rotate-1"];
  return (
    <section aria-labelledby="home-writing" className="bg-paper">
      <div className="gutter grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-5">
          <h2 id="home-writing" className="font-display text-7xl font-extrabold leading-[0.85] md:text-8xl">
            Writing
          </h2>
          <p className="mt-6 max-w-md text-xl leading-relaxed text-mortar">
            Essays, poems and a first novel, most of them written at the end of a working day.
          </p>
          <ul className="mt-8 space-y-4">
            {books.map((b) => (
              <li key={b.slug}>
                <Link href="/writing" className="font-body text-3xl italic hover:underline">
                  {b.title}
                </Link>
                <p className="text-base text-mortar">
                  {b.kind}, {bookStatusLabel[b.status].toLowerCase()}
                </p>
              </li>
            ))}
          </ul>
          <Link href="/writing" className="text-link mt-8 inline-block text-base">
            Read about the books
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="flex items-end justify-center gap-3 self-end border-b-8 border-ink pt-6 sm:gap-5 md:col-span-6 md:col-start-7"
        >
          {books.map((b, i) => (
            <BookCover
              key={b.slug}
              book={b}
              className={`w-[30%] max-w-48 text-[2.1vw] sm:text-[12px] lg:text-[15px] ${tilts[i % tilts.length]} origin-bottom`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
