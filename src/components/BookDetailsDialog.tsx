import { useEffect, useId, useRef } from "react";
import {
  BOOK_STATUSES,
  isBookStatus,
  STATUS_TO_LABEL,
  type Book,
  type BookStatus,
} from "../sampleBooks";
import styled, { css } from "styled-components";

const Dialog = styled.dialog`
  margin: auto;
  width: min(480px, 100% - 2rem);
  padding: 2rem;
  border-radius: ${({ theme }) => theme.radii.large};
  border: none;
  box-shadow: ${({ theme }) => theme.shadows.dialog};
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  &::backdrop {
    background-color: ${({ theme }) => theme.colors.backdrop};
  }
`;

const DialogHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
`;

const DialogTitle = styled.h2`
  overflow-wrap: anywhere;
`;

const detailsGrid = css`
  display: grid;
  grid-template-columns: 9rem 1fr;
  gap: 0.5rem 1rem;
`;

const DetailsList = styled.dl`
  ${detailsGrid}
  margin-block: 1.5rem;

  dt {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const ShelfField = styled.div`
  ${detailsGrid}
  align-items: baseline;

  label {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  select {
    font: inherit;
  }
`;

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
    <Dialog ref={dialogRef} onClose={onClose} aria-labelledby={headingId}>
      <DialogHeader>
        <DialogTitle id={headingId}>{book.title}</DialogTitle>
        <form method="dialog">
          <button aria-label="Close dialog">X</button>
        </form>
      </DialogHeader>
      <DetailsList>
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
      </DetailsList>
      <ShelfField>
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
      </ShelfField>
    </Dialog>
  );
}

export default BookDetailsDialog;
