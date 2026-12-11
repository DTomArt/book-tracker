import { useEffect, useState } from "react";
import BookList from "./components/BookList";
import Sidebar from "./components/Sidebar";
import sampleBooks, {
  isBookStatus,
  type Book,
  type BookStatus,
} from "./sampleBooks";
import styled from "styled-components";

const STORAGE_KEY = "books";
const getTitleSortKey = (title: string) => title.replace(/^(the|a|an)\s+/i, "");

const AppLayout = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.background};
  font-family: ${({ theme }) => theme.fonts.body};
`;

const MainContent = styled.main`
  padding: 40px;
  flex: 1;
  min-width: 0;
`;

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
    return sampleBooks;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    } catch {
      console.warn("LocalStorage: Could not save data");
    }
  }, [books]);

  const sortedBooks = books.toSorted((firstBook, secondBook) =>
    getTitleSortKey(firstBook.title).localeCompare(
      getTitleSortKey(secondBook.title),
    ),
  );
  const booksReading = sortedBooks.filter((book) => book.status === "reading");
  const booksToRead = sortedBooks.filter((book) => book.status === "toRead");
  const booksFinished = sortedBooks.filter(
    (book) => book.status === "finished",
  );

  const changeStatus = (bookId: string, newStatus: BookStatus) =>
    setBooks((previousBooks) =>
      previousBooks.map((book) =>
        book.id === bookId ? { ...book, status: newStatus } : book,
      ),
    );

  return (
    <AppLayout>
      <Sidebar />
      <MainContent>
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
      </MainContent>
    </AppLayout>
  );
}

export default App;
