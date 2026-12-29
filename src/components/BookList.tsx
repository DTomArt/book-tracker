import BookCard from "./BookCard";
import { type Book, type BookStatus } from "../sampleBooks";
import { useEffect, useId, useRef, useState } from "react";
import styled from "styled-components";

const BookListDiv = styled.div`
  --shelf-spacing: 40px;
  --book-gap: 50px;
  --shadow-room-vertical: 50px;
  --shadow-room-horizontal: 20px;
  --shelf-height: 14px;
  --shelf-layer: 10;
  --button-size: 30px;
  --button-top: 55%;
  --button-layer: 20;
  position: relative;
  margin-block: var(--shelf-spacing);
`;

const BookListHeader = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 1rem;
`;

const BookListRow = styled.ul`
  display: flex;
  gap: var(--book-gap);
  list-style: none;
  overflow-x: auto;
  scrollbar-width: none;
  /* Extra room so card shadows aren't clipped; negative margin cancels the layout shift */
  padding-block: var(--shadow-room-vertical);
  margin-block: calc(-1 * var(--shadow-room-vertical));
  padding-inline: var(--shadow-room-horizontal);
  margin-inline: calc(-1 * var(--shadow-room-horizontal));
`;

const BookListShelf = styled.div`
  position: relative;
  z-index: var(--shelf-layer);
  height: var(--shelf-height);
  border-radius: ${({ theme }) => theme.radii.small}
    ${({ theme }) => theme.radii.small} 0 0;
  background-color: ${({ theme }) => theme.colors.surface};
`;

const BookListButton = styled.button`
  width: var(--button-size);
  height: var(--button-size);
  border: none;
  cursor: pointer;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.surface};
  position: absolute;
  top: var(--button-top);
  transform: translateY(-50%);
  z-index: var(--button-layer);
`;

const BookListButtonLeft = styled(BookListButton)`
  left: 0;
`;

const BookListButtonRight = styled(BookListButton)`
  right: 0;
`;

function BookList({
  label,
  status,
  books,
  onStatusChange,
  onSelect,
}: {
  label: string;
  status: BookStatus;
  books: Book[];
  onStatusChange: (bookId: string, newStatus: BookStatus) => void;
  onSelect: (bookId: string) => void;
}) {
  const list = books.map((book) => {
    return <BookCard key={book.id} book={book} onSelect={onSelect} />;
  });
  const rowRef = useRef<HTMLUListElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const scrollRow = (direction: 1 | -1) => {
    if (rowRef.current === null) {
      return;
    }
    const rowWidth = rowRef.current.clientWidth;
    rowRef.current.scrollBy({ left: direction * rowWidth, behavior: "smooth" });
  };

  const updateScrollButtons = () => {
    const row = rowRef.current;
    if (row === null) {
      return;
    }
    const maxScrollLeft = row.scrollWidth - row.clientWidth;
    setCanScrollLeft(row.scrollLeft > 1);
    setCanScrollRight(row.scrollLeft < maxScrollLeft - 1);
  };

  useEffect(() => {
    const row = rowRef.current;
    if (row === null) {
      return;
    }
    const resizeObserver = new ResizeObserver(updateScrollButtons);
    resizeObserver.observe(row);
    return () => {
      resizeObserver.disconnect();
    };
  }, [books]);

  const headingId = useId();

  return (
    <BookListDiv
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        const bookId = event.dataTransfer.getData("text/plain");
        onStatusChange(bookId, status);
        event.preventDefault();
      }}
    >
      <BookListHeader id={headingId}>{label}</BookListHeader>
      {canScrollLeft && (
        <BookListButtonLeft
          onClick={() => scrollRow(-1)}
          aria-label={`Scroll ${label} left`}
          tabIndex={-1}
        >
          ←
        </BookListButtonLeft>
      )}
      <BookListRow
        ref={rowRef}
        onScroll={updateScrollButtons}
        tabIndex={0}
        aria-labelledby={headingId}
      >
        {list}
      </BookListRow>
      {canScrollRight && (
        <BookListButtonRight
          onClick={() => scrollRow(1)}
          aria-label={`Scroll ${label} right`}
          tabIndex={-1}
        >
          →
        </BookListButtonRight>
      )}
      <BookListShelf />
    </BookListDiv>
  );
}

export default BookList;
