import { useState } from "react";
import "./App.css";
import BookList from "./components/BookList";
import Sidebar from "./components/Sidebar";
import initialBooks, { type BookStatus } from "./components/initialBooks";

function App() {
  const [books, setBooks] = useState(initialBooks);
  const booksReading = books.filter((book) => book.status === "reading");
  const booksToRead = books.filter((book) => book.status === "toRead");
  const booksFinished = books.filter((book) => book.status === "finished");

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
