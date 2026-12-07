import "./BookCard.css";
import type { Book } from "../sampleBooks";

function BookCard({
  book,
}: {
  book: Pick<Book, "id" | "title" | "imageUrl" | "rating">;
}) {
  return (
    <li
      className="book-card"
      draggable
      onDragStart={(event) => event.dataTransfer.setData("text/plain", book.id)}
    >
      <img
        className="book-card-cover"
        src={book.imageUrl}
        alt={"Cover of " + book.title}
        draggable={false}
      />
      {book.rating && (
        <div className="book-card-rating-overlay">
          <span
            className="book-card-rating-badge"
            role="img"
            aria-label={`Rated ${book.rating} out of 5`}
          >
            ★{book.rating}
          </span>
        </div>
      )}
    </li>
  );
}

export default BookCard;
