import "./App.css";
import BookList from "./components/BookList";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <h1>My books</h1>
        <BookList />
      </main>
    </div>
  );
}

export default App;
