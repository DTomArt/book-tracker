import type { Book } from "../sampleBooks";
import styled from "styled-components";
import BookCover from "./BookCover";

const Card = styled.li`
  width: 150px;
  aspect-ratio: 2 / 3;
  border-radius: ${({ theme }) => theme.radii.medium};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.card};
  flex-shrink: 0;
  position: relative;
  &:has(:focus-visible) {
    outline: 2px solid ${({ theme }) => theme.colors.focusOnLight};
    outline-offset: 2px;
  }

  &:hover img {
    transform: scale(1.08);
  }
`;

const CardButton = styled.button`
  position: absolute;
  inset: 0;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  font: inherit;
`;

const RatingOverlay = styled.div`
  position: absolute;
  inset: 0;
  padding-bottom: 5px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
`;

const RatingBadge = styled.span`
  background-color: ${({ theme }) => theme.colors.overlay};
  color: ${({ theme }) => theme.colors.rating};
  font-weight: bold;
  padding: 6px 12px;
  border-radius: ${({ theme }) => theme.radii.pill};
`;

function BookCard({
  book,
  onSelect,
}: {
  book: Pick<Book, "id" | "title" | "imageUrl" | "rating">;
  onSelect: (bookId: string) => void;
}) {
  return (
    <Card
      draggable
      onDragStart={(event) => event.dataTransfer.setData("text/plain", book.id)}
    >
      <CardButton
        data-book-id={book.id}
        aria-haspopup="dialog"
        onClick={() => onSelect(book.id)}
      >
        <BookCover
          title={book.title}
          imageUrl={book.imageUrl}
          alt={"Cover of " + book.title}
        />
        {book.rating && (
          <RatingOverlay>
            <RatingBadge
              role="img"
              aria-label={`Rated ${book.rating} out of 5`}
            >
              ★{book.rating}
            </RatingBadge>
          </RatingOverlay>
        )}
      </CardButton>
    </Card>
  );
}

export default BookCard;
