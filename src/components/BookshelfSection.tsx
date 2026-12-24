import { Bookshelf, type BookshelfBook } from "@/components/motion/bookshelf";

const books: BookshelfBook[] = [
  {
    id: "rich-dad-poor-dad",
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    color: "#7c2d12",
  },
  {
    id: "subtle-art",
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    color: "#ea580c",
  },
  {
    id: "48-laws-of-power",
    title: "The 48 Laws of Power",
    author: "Robert Greene",
    color: "#7f1d1d",
  },
  {
    id: "subconscious-mind",
    title: "The Power of Your Subconscious Mind",
    author: "Joseph Murphy",
    color: "#1e3a8a",
  },
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    color: "#f5f5f4",
  },
  {
    id: "king-of-pride",
    title: "King of Pride",
    author: "Ana Huang",
    color: "#831843",
  },
  {
    id: "art-of-being-alone",
    title: "The Art of Being Alone",
    author: "Renuka Gavrani",
    color: "#0f766e",
  },
  {
    id: "dont-love-you-anymore",
    title: "I Don't Love You Anymore",
    author: "Rithvik Singh",
    color: "#334155",
  },
];

const BookshelfSection = () => (
  <section id="bookshelf" className="w-full space-y-2">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <p className="text-sm font-light text-muted-foreground sm:text-[15px]">
        Aside from coursework, here&rsquo;s what I&rsquo;ve been reading.
      </p>
      <p className="text-xs text-muted-foreground/75">
        Select a book or use arrow keys to view its cover.
      </p>
    </div>
    <Bookshelf books={books} height={260} defaultValue={books[4].id} />
  </section>
);

export default BookshelfSection;
