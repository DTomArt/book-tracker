import { useEffect, useId, useRef } from "react";
import {
  BOOK_STATUSES,
  isBookStatus,
  STATUS_TO_LABEL,
  type Book,
  type BookStatus,
} from "../sampleBooks";
import styled, { css } from "styled-components";
import BookCover from "./BookCover";

const Dialog = styled.dialog`
  margin: auto;
  width: min(540px, 100% - 2rem);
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

const BookCardFrame = styled.div`
  width: 150px;
  aspect-ratio: 2 / 3;
  position: relative;
  border-radius: ${({ theme }) => theme.radii.medium};
  overflow: hidden;
  flex-shrink: 0;
`;

const DialogHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
`;

const CloseButton = styled.button`
  width: 2rem;
  height: 2rem;
  margin: -0.25rem -0.25rem 0 0;
  border: none;
  border-radius: ${({ theme }) => theme.radii.medium};
  background: none;
  color: inherit;
  font: inherit;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background-color: ${({ theme }) => theme.colors.background};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.focusOnLight};
    outline-offset: 0;
  }
`;

const DialogTitle = styled.h2`
  overflow-wrap: anywhere;
`;

const DialogLayout = styled.div`
  display: flex;
  gap: 2rem;
  align-items: flex-start;
  margin-top: 1rem;
  flex-wrap: wrap;
  justify-content: center;
`;

const detailsGrid = css`
  display: grid;
  grid-template-columns: 9rem 1fr;
  gap: 0.5rem;
`;

const DetailsList = styled.dl`
  ${detailsGrid}

  dt {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const AllDetailsList = styled.div`
  flex: 1;
`;

const ShelfField = styled.div`
  ${detailsGrid}
  align-items: baseline;
  margin-top: 2rem;

  label {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  select {
    font: inherit;
    padding: 0.5rem;
    border-radius: ${({ theme }) => theme.radii.medium};
    border: 3px double ${({ theme }) => theme.colors.border};

    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.colors.focusOnLight};
      outline-offset: 2px;
    }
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
          <CloseButton aria-label="Close dialog">×</CloseButton>
        </form>
      </DialogHeader>
      <DialogLayout>
        <AllDetailsList>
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
                <dd>★{book.rating}</dd>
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
        </AllDetailsList>
        <BookCardFrame>
          <BookCover title={book.title} imageUrl={book.imageUrl} alt="" />
        </BookCardFrame>
      </DialogLayout>
    </Dialog>
  );
}

export default BookDetailsDialog;
