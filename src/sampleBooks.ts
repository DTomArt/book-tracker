export const BOOK_STATUSES = ["reading", "toRead", "finished"] as const;
export type BookStatus = (typeof BOOK_STATUSES)[number];
export const STATUS_TO_LABEL: Record<BookStatus, string> = {
  reading: "Reading",
  finished: "Finished",
  toRead: "To Read",
};

export const isBookStatus = (value: string): value is BookStatus => {
  return (BOOK_STATUSES as readonly string[]).includes(value);
};

export type Book = {
  id: string;
  title: string;
  imageUrl: string;
  author: string;
  isbn: string;
  numberOfPages: number;
  rating?: 1 | 2 | 3 | 4 | 5;
  status: BookStatus;
};

const sampleBooks: Book[] = [
  {
    id: "1",
    title: "Harry Potter and the goblet of fire",
    imageUrl: "https://covers.openlibrary.org/b/id/15158661-L.jpg",
    author: "J.K. Rowling",
    isbn: "9780747546245",
    numberOfPages: 636,
    status: "reading",
  },
  {
    id: "2",
    title: "Harry Potter and the Philosopher's stone",
    imageUrl: "https://covers.openlibrary.org/b/id/7355968-L.jpg",
    author: "J.K. Rowling",
    isbn: "9780747532699",
    numberOfPages: 223,
    status: "reading",
  },
  {
    id: "3",
    title: "The Hobbit",
    imageUrl: "https://covers.openlibrary.org/b/id/11065702-L.jpg",
    author: "J.R.R. Tolkien",
    isbn: "9780547928227",
    numberOfPages: 300,
    status: "reading",
  },
  {
    id: "4",
    title: "1984",
    imageUrl: "https://covers.openlibrary.org/b/id/8579180-L.jpg",
    author: "George Orwell",
    isbn: "9780451524935",
    numberOfPages: 328,
    status: "reading",
  },
  {
    id: "5",
    title: "To Kill a Mockingbird",
    imageUrl: "https://covers.openlibrary.org/b/id/15153357-L.jpg",
    author: "Harper Lee",
    isbn: "9780060935467",
    numberOfPages: 336,
    status: "reading",
  },
  {
    id: "6",
    title: "The Great Gatsby",
    imageUrl: "https://covers.openlibrary.org/b/id/8458093-L.jpg",
    author: "F. Scott Fitzgerald",
    isbn: "9780743273565",
    numberOfPages: 180,
    status: "reading",
  },
  {
    id: "7",
    title: "Pride and Prejudice",
    imageUrl: "https://covers.openlibrary.org/b/id/12645114-L.jpg",
    author: "Jane Austen",
    isbn: "9780141439518",
    numberOfPages: 480,
    status: "toRead",
  },
  {
    id: "8",
    title: "The Fellowship of the Ring",
    imageUrl: "https://covers.openlibrary.org/b/id/12373902-L.jpg",
    author: "J.R.R. Tolkien",
    isbn: "9780547928210",
    numberOfPages: 398,
    status: "toRead",
  },
  {
    id: "9",
    title: "Brave New World",
    imageUrl: "https://covers.openlibrary.org/b/id/10735512-L.jpg",
    author: "Aldous Huxley",
    isbn: "9780060850524",
    numberOfPages: 288,
    status: "toRead",
  },
  {
    id: "10",
    title: "The Catcher in the Rye",
    imageUrl: "https://covers.openlibrary.org/b/id/6470931-L.jpg",
    author: "J.D. Salinger",
    isbn: "9780316769488",
    numberOfPages: 277,
    status: "toRead",
  },
  {
    id: "11",
    title: "Dune",
    imageUrl: "https://covers.openlibrary.org/b/id/14856017-L.jpg",
    author: "Frank Herbert",
    isbn: "9780441013593",
    numberOfPages: 544,
    status: "toRead",
  },
  {
    id: "12",
    title: "The Alchemist",
    imageUrl: "https://covers.openlibrary.org/b/id/15091614-L.jpg",
    author: "Paulo Coelho",
    isbn: "9780062315007",
    numberOfPages: 208,
    status: "toRead",
  },
  {
    id: "13",
    title: "Animal Farm",
    imageUrl: "https://covers.openlibrary.org/b/id/15162578-L.jpg",
    author: "George Orwell",
    isbn: "9780451526342",
    numberOfPages: 140,
    rating: 5,
    status: "finished",
  },
  {
    id: "14",
    title: "Fahrenheit 451",
    imageUrl: "https://covers.openlibrary.org/b/id/15162572-L.jpg",
    author: "Ray Bradbury",
    isbn: "9781451673319",
    numberOfPages: 256,
    rating: 3,
    status: "finished",
  },
  {
    id: "15",
    title: "The Little Prince",
    imageUrl: "https://covers.openlibrary.org/b/id/7268667-L.jpg",
    author: "Antoine de Saint-Exupéry",
    isbn: "9780156012195",
    numberOfPages: 96,
    rating: 5,
    status: "finished",
  },
  {
    id: "16",
    title: "The Secret History",
    imageUrl: "https://covers.openlibrary.org/b/id/744854-L.jpg",
    author: "Donna Tartt",
    isbn: "9781400031702",
    numberOfPages: 559,
    rating: 2,
    status: "finished",
  },
  {
    id: "17",
    title: "Little Women",
    imageUrl: "https://covers.openlibrary.org/b/id/102833-L.jpg",
    author: "Louisa May Alcott",
    isbn: "9780140390698",
    numberOfPages: 449,
    rating: 4,
    status: "finished",
  },
  {
    id: "18",
    title: "The Name of the Wind",
    imageUrl: "https://covers.openlibrary.org/b/id/8259445-L.jpg",
    author: "Patrick Rothfuss",
    isbn: "9780756404741",
    numberOfPages: 722,
    status: "reading",
  },
  {
    id: "19",
    title: "The Road",
    imageUrl: "https://covers.openlibrary.org/b/id/14818095-L.jpg",
    author: "Cormac McCarthy",
    isbn: "9780307387899",
    numberOfPages: 287,
    status: "reading",
  },
  {
    id: "20",
    title: "Neuromancer",
    imageUrl: "https://covers.openlibrary.org/b/id/15237328-L.jpg",
    author: "William Gibson",
    isbn: "9780441569595",
    numberOfPages: 271,
    status: "reading",
  },
  {
    id: "21",
    title:
      "The Life and Strange Surprizing Adventures of Robinson Crusoe, of York, Mariner: Who lived Eight and Twenty Years, all alone in an un-inhabited Island on the Coast of America, near the Mouth of the Great River of Oroonoque; Having been cast on Shore by Shipwreck, wherein all the Men perished but himself. With An Account how he was at last as strangely deliver'd by Pyrates",
    imageUrl: "https://covers.openlibrary.org/b/id/109064-L.jpg",
    author: "Daniel Defoe",
    isbn: "9780141439822",
    numberOfPages: 304,
    status: "reading",
  },
  // Edge case: broken cover
  {
    id: "22",
    title: "Frankenstein",
    imageUrl:
      "https://covers.openlibrary.org/b/id/999999999-L.jpg?default=false",
    author: "Mary Shelley",
    isbn: "9780141439471",
    numberOfPages: 273,
    status: "reading",
  },
  // Edge case: broken cover and long title
  {
    id: "23",
    title:
      "The Persecution and Assassination of Jean-Paul Marat as Performed by the Inmates of the Asylum of Charenton Under the Direction of the Marquis de Sade",
    imageUrl:
      "https://covers.openlibrary.org/b/id/999999999-L.jpg?default=false",
    author: "Peter Weiss",
    isbn: "9780689705687",
    numberOfPages: 124,
    status: "reading",
  },
  // Edge case: one long unbreakable word (made-up book), broken cover
  {
    id: "24",
    title:
      "Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch",
    imageUrl:
      "https://covers.openlibrary.org/b/id/999999999-L.jpg?default=false",
    author: "Test Author",
    isbn: "0000000000000",
    numberOfPages: 100,
    status: "toRead",
  },
  // Edge case: many authors
  {
    id: "25",
    title: "Design Patterns",
    imageUrl: "https://covers.openlibrary.org/b/id/10827044-L.jpg",
    author:
      "Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides",
    isbn: "9780201633610",
    numberOfPages: 395,
    status: "toRead",
  },
];

export default sampleBooks;
