import "./BookCard.css";
import type { Book } from "./initialBooks";

function BookCard({
  book,
}: {
  book: Pick<Book, "id" | "title" | "imageUrl" | "status">;
}) {
  return (
    <li className="book-card"
        draggable
        onDragStart={(event) => event.dataTransfer.setData("text/plain", book.id)}
    >
      <img
        className="book-card-cover"
        src={book.imageUrl}
        alt={"Cover of " + book.title}
        draggable={false}
      />
    </li>
  );
}

export default BookCard;
