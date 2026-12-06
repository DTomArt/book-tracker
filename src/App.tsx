import { useEffect, useState } from "react";
import "./App.css";
import BookList from "./components/BookList";
import Sidebar from "./components/Sidebar";
import defaultBooks, {
  isBookStatus,
  type Book,
  type BookStatus,
} from "./components/initialBooks";

const STORAGE_KEY = "books";

function App() {
  const [books, setBooks] = useState(() => {
    try {
      const savedBooks = localStorage.getItem(STORAGE_KEY);
      if (savedBooks) {
        const parsedBooks = JSON.parse(savedBooks);
        if (
          Array.isArray(parsedBooks) &&
          parsedBooks.every(
            (item) => typeof item?.id === "string" && isBookStatus(item.status),
          )
        ) {
          return parsedBooks as Book[];
        }
      }
    } catch {
      console.warn("LocalStorage: could not read saved books");
    }
    return defaultBooks;
  });
  const booksReading = books.filter((book) => book.status === "reading");
  const booksToRead = books.filter((book) => book.status === "toRead");
  const booksFinished = books.filter((book) => book.status === "finished");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    } catch {
      console.warn("LocalStorage: Could not save data");
    }
  }, [books]);

  const changeStatus = (bookId: string, newStatus: BookStatus) =>
    setBooks((previousBooks) =>
      previousBooks.map((book) =>
        book.id === bookId ? { ...book, status: newStatus } : book,
      ),
    );

  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <BookList
          label="Reading"
          status="reading"
          books={booksReading}
          onStatusChange={changeStatus}
        />
        <BookList
          label="To Read"
          status="toRead"
          books={booksToRead}
          onStatusChange={changeStatus}
        />
        <BookList
          label="Finished"
          status="finished"
          books={booksFinished}
          onStatusChange={changeStatus}
        />
      </main>
    </div>
  );
}

export default App;
