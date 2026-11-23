import BookCard from "./BookCard";
import { type Book } from "./books";
import "./BookList.css";
import { useEffect, useRef, useState } from "react";

function BookList({ label, books }: { label: string; books: Book[] }) {
  const list = books.map((book) => {
    return (
      <BookCard key={book.id} title={book.title} imageUrl={book.imageUrl} />
    );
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
  }, []);

  return (
    <div className="book-list">
      <h2 className="book-list-header">{label}</h2>
      {canScrollLeft && (
        <button
          className="book-list-button book-list-button-left"
          onClick={() => scrollRow(-1)}
          aria-label={`Scroll ${label} left`}
          tabIndex={-1}
        >
          ←
        </button>
      )}
      <ul className="book-list-row" ref={rowRef} onScroll={updateScrollButtons} tabIndex={0} aria-label={label}>
        {list}
      </ul>
      {canScrollRight && (
        <button
          className="book-list-button book-list-button-right"
          onClick={() => scrollRow(1)}
          aria-label={`Scroll ${label} right`}
          tabIndex={-1}
        >
          →
        </button>
      )}
      <div className="book-list-shelf"></div>
    </div>
  );
}

export default BookList;
