import { useEffect, useState } from "react";
import BookList from "./components/BookList";
import Sidebar from "./components/Sidebar";
import sampleBooks, {
  BOOK_STATUSES,
  isBookStatus,
  STATUS_TO_LABEL,
  type Book,
  type BookStatus,
} from "./sampleBooks";
import styled from "styled-components";
import BookDetailsDialog from "./components/BookDetailsDialog";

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

  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);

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

  const selectedBook = sortedBooks.find((book) => book.id === selectedBookId);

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
        {selectedBook && (
          <BookDetailsDialog
            book={selectedBook}
            onClose={() => {
              document
                .querySelector<HTMLButtonElement>(
                  `[data-book-id="${selectedBookId}"]`,
                )
                ?.focus();
              setSelectedBookId(null);
            }}
            onStatusChange={changeStatus}
          />
        )}
        {BOOK_STATUSES.map((status) => (
          <BookList
            key={status}
            label={STATUS_TO_LABEL[status]}
            status={status}
            books={sortedBooks.filter((book) => book.status === status)}
            onStatusChange={changeStatus}
            onSelect={setSelectedBookId}
          />
        ))}
      </MainContent>
    </AppLayout>
  );
}

export default App;
