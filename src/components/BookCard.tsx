import "./BookCard.css";
import type { Book } from "./books";

function BookCard(book: Pick<Book, "title" | "imageUrl">) {
  return (
    <li className="book-card">
      <img
        className="book-card-cover"
        src={book.imageUrl}
        alt={"Cover of " + book.title}
      />
    </li>
  );
}

export default BookCard;
