import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { BookList } from "@/components/writing/BookList";
import { books } from "@/data/books";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Essays, poems and fiction by Wilfred, builder and writer. See what is finished and what is on the way.",
};

export default function WritingPage() {
  return (
    <>
      <PageIntro title="Writing">
        <p>
          Wilfred writes about building sites, family and the evenings in between. None of
          the books are on sale yet. Ask to hear when one is out and he will message you.
        </p>
      </PageIntro>
      <div className="pb-24">
        <BookList books={books} />
      </div>
    </>
  );
}
