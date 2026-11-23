import "./App.css";
import BookList from "./components/BookList";
import Sidebar from "./components/Sidebar";
import { booksFinished, booksReading, booksToRead } from "./components/books";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <BookList label="Reading" books={booksReading} />
        <BookList label="To Read" books={booksToRead} />
        <BookList label="Finished" books={booksFinished} />
      </main>
    </div>
  );
}

export default App;
