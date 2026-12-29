import { useEffect, useId, useRef } from "react";
import {
  BOOK_STATUSES,
  isBookStatus,
  STATUS_TO_LABEL,
  type Book,
  type BookStatus,
} from "../sampleBooks";

function BookDetailsDialog({
  book,
  onStatusChange,
  onClose,
}: {
  book: Book;
  onStatusChange: (bookId: string, newStatus: BookStatus) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  const selectId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    dialog.showModal();
  }, []);

  return (
    <dialog ref={dialogRef} onClose={onClose} aria-labelledby={headingId}>
      <h2 id={headingId}>{book.title}</h2>
      <form method="dialog">
        <button aria-label="Close dialog">X</button>
      </form>
      <dl>
        <dt>Author:</dt>
        <dd>{book.author}</dd>
        <dt>ISBN:</dt>
        <dd>{book.isbn}</dd>
        <dt>Number of pages:</dt>
        <dd>{book.numberOfPages}</dd>
        {book.rating && (
          <>
            <dt>Rating:</dt>
            <dd>{book.rating}</dd>
          </>
        )}
      </dl>
      <label htmlFor={selectId}>Shelf:</label>
      <select
        id={selectId}
        value={book.status}
        onChange={(event) => {
          const status = event.target.value;
          if (isBookStatus(status)) {
            onStatusChange(book.id, status);
          }
        }}
      >
        {BOOK_STATUSES.map((status) => (
          <option key={status} value={status}>
            {STATUS_TO_LABEL[status]}
          </option>
        ))}
      </select>
    </dialog>
  );
}

export default BookDetailsDialog;
