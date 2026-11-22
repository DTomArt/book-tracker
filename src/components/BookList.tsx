import BookCard from "./BookCard";
import books from "./books";
import "./BookList.css";
import { useRef } from "react";

function BookList() {
  const list = books.map((book) => {
    return <BookCard key={book.id} title={book.title} imageUrl={book.imageUrl} />;
  });
  const rowRef = useRef<HTMLUListElement>(null);
  const handleClick = (direction: 1 | -1) => {
    if (rowRef.current === null) {
      return;
    }
    const rowWidth = rowRef.current.clientWidth;
    rowRef.current.scrollBy({ left: direction * rowWidth, behavior: "smooth" });
  };

  return (
    <div className="book-list">
      <button className="book-list-button book-list-button-left" onClick={() => handleClick(-1)}>←</button>
      <ul className="book-list-row" ref={rowRef}>
        {list}
      </ul>
      <button className="book-list-button book-list-button-right" onClick={() => handleClick(1)}>→</button>
      <div className="book-list-shelf"></div>
    </div>
  );
}

export default BookList;
