import type { Book } from "../sampleBooks";
import styled from "styled-components";

const Card = styled.li`
  width: 150px;
  height: 220px;
  border-radius: ${({ theme }) => theme.radii.medium};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.card};
  flex-shrink: 0;
  position: relative;
`;

const Cover = styled.img.attrs({ draggable: false })`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s ease;
  ${Card}:hover & {
    transform: scale(1.08);
  }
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
}: {
  book: Pick<Book, "id" | "title" | "imageUrl" | "rating">;
}) {
  return (
    <Card
      draggable
      onDragStart={(event) => event.dataTransfer.setData("text/plain", book.id)}
    >
      <Cover src={book.imageUrl} alt={"Cover of " + book.title} />
      {book.rating && (
        <RatingOverlay>
          <RatingBadge role="img" aria-label={`Rated ${book.rating} out of 5`}>
            ★{book.rating}
          </RatingBadge>
        </RatingOverlay>
      )}
    </Card>
  );
}

export default BookCard;
