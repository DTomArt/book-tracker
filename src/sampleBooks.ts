const BOOK_STATUSES = ["reading", "toRead", "finished"] as const;
export type BookStatus = (typeof BOOK_STATUSES)[number];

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
    imageUrl: "https://libris.to/media/jacket/41392077o.jpg",
    author: "J.K. Rowling",
    isbn: "9780747546245",
    numberOfPages: 636,
    status: "reading",
  },
  {
    id: "2",
    title: "Harry Potter and the Philosopher's stone",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHieeFL0qrp9RTxYYTC3fnX6YPaJZ2JiJCKQqmhIyGn3yx1FM8nCBKGfQ&s=10",
    author: "J.K. Rowling",
    isbn: "9780747532699",
    numberOfPages: 223,
    status: "reading",
  },
  {
    id: "3",
    title: "The Hobbit",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg",
    author: "J.R.R. Tolkien",
    isbn: "9780547928227",
    numberOfPages: 300,
    status: "reading",
  },
  {
    id: "4",
    title: "1984",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
    author: "George Orwell",
    isbn: "9780451524935",
    numberOfPages: 328,
    status: "reading",
  },
  {
    id: "5",
    title: "To Kill a Mockingbird",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780060935467-L.jpg",
    author: "Harper Lee",
    isbn: "9780060935467",
    numberOfPages: 336,
    status: "reading",
  },
  {
    id: "6",
    title: "The Great Gatsby",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg",
    author: "F. Scott Fitzgerald",
    isbn: "9780743273565",
    numberOfPages: 180,
    status: "reading",
  },
  {
    id: "7",
    title: "Pride and Prejudice",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
    author: "Jane Austen",
    isbn: "9780141439518",
    numberOfPages: 480,
    status: "toRead",
  },
  {
    id: "8",
    title: "The Fellowship of the Ring",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780547928210-L.jpg",
    author: "J.R.R. Tolkien",
    isbn: "9780547928210",
    numberOfPages: 398,
    status: "toRead",
  },
  {
    id: "9",
    title: "Brave New World",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780060850524-L.jpg",
    author: "Aldous Huxley",
    isbn: "9780060850524",
    numberOfPages: 288,
    status: "toRead",
  },
  {
    id: "10",
    title: "The Catcher in the Rye",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780316769488-L.jpg",
    author: "J.D. Salinger",
    isbn: "9780316769488",
    numberOfPages: 277,
    status: "toRead",
  },
  {
    id: "11",
    title: "Dune",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780441013593-L.jpg",
    author: "Frank Herbert",
    isbn: "9780441013593",
    numberOfPages: 544,
    status: "toRead",
  },
  {
    id: "12",
    title: "The Alchemist",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
    author: "Paulo Coelho",
    isbn: "9780062315007",
    numberOfPages: 208,
    status: "toRead",
  },
  {
    id: "13",
    title: "Animal Farm",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780451526342-L.jpg",
    author: "George Orwell",
    isbn: "9780451526342",
    numberOfPages: 140,
    rating: 4,
    status: "finished",
  },
  {
    id: "14",
    title: "Fahrenheit 451",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9781451673319-L.jpg",
    author: "Ray Bradbury",
    isbn: "9781451673319",
    numberOfPages: 256,
    rating: 4,
    status: "finished",
  },
  {
    id: "15",
    title: "The Little Prince",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780156012195-L.jpg",
    author: "Antoine de Saint-Exupéry",
    isbn: "9780156012195",
    numberOfPages: 96,
    rating: 4,
    status: "finished",
  },
  {
    id: "16",
    title: "The Secret History",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9781400031702-L.jpg",
    author: "Donna Tartt",
    isbn: "9781400031702",
    numberOfPages: 559,
    rating: 4,
    status: "finished",
  },
  {
    id: "17",
    title: "Little Women",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780140390698-L.jpg",
    author: "Louisa May Alcott",
    isbn: "9780140390698",
    numberOfPages: 449,
    rating: 4,
    status: "finished",
  },
  {
    id: "18",
    title: "The Name of the Wind",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780756404741-L.jpg",
    author: "Patrick Rothfuss",
    isbn: "9780756404741",
    numberOfPages: 722,
    status: "reading",
  },
  {
    id: "19",
    title: "The Road",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780307387899-L.jpg",
    author: "Cormac McCarthy",
    isbn: "9780307387899",
    numberOfPages: 287,
    status: "reading",
  },
  {
    id: "20",
    title: "Neuromancer",
    imageUrl: "https://covers.openlibrary.org/b/isbn/9780441569595-L.jpg",
    author: "William Gibson",
    isbn: "9780441569595",
    numberOfPages: 271,
    status: "reading",
  },
];

export default sampleBooks;
