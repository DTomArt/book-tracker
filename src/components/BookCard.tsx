import type { Book } from "../sampleBooks";
import styled from "styled-components";
import { useState } from "react";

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

const Cover = styled.img.attrs({ draggable: false })<{ $loaded: boolean }>`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition:
    transform 0.2s ease,
    opacity 0.3s ease;
  position: absolute;
  inset: 0;
  opacity: ${({ $loaded }) => ($loaded ? 1 : 0)};
  ${Card}:hover & {
    transform: scale(1.08);
  }
`;

const CoverPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  text-align: center;
  font-family: Georgia, serif;
  font-weight: bold;
  line-height: 1.3;
  background:
    linear-gradient(160deg, rgba(255, 255, 255, 0.15), transparent),
    ${({ theme }) => theme.colors.coverPlaceholder};
  color: ${({ theme }) => theme.colors.surface};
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
  const [coverStatus, setCoverStatus] = useState<
    "loading" | "loaded" | "failed"
  >("loading");

  return (
    <Card
      draggable
      onDragStart={(event) => event.dataTransfer.setData("text/plain", book.id)}
    >
      <CardButton data-book-id={book.id} aria-haspopup="dialog" onClick={() => onSelect(book.id)}>
        <CoverPlaceholder aria-hidden={coverStatus !== "failed"}>
          {book.title}
        </CoverPlaceholder>
        {coverStatus !== "failed" && (
          <Cover
            src={book.imageUrl}
            alt={"Cover of " + book.title}
            $loaded={coverStatus === "loaded"}
            loading="lazy"
            onLoad={(event) =>
              setCoverStatus(
                event.currentTarget.naturalWidth <= 1 ? "failed" : "loaded",
              )
            }
            onError={() => setCoverStatus("failed")}
          />
        )}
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
