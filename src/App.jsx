import { useState } from "react";
import { searchBooks } from "./api";
import BookCard from "./BookCard";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    const results = await searchBooks(query);
    setBooks(results);
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark");
  };

  return (
    <div className="app">
      <header>
        <h1>📚 Book Finder</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {darkMode ? "☀️" : "🌙"}
        </button>
      </header>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for books..."
        />
        <button type="submit">Search</button>
      </form>

      <div className="book-list">
        {books.length === 0 ? (
          <p>No books found</p>
        ) : (
          books.map((book, index) => <BookCard key={index} book={book} />)
        )}
      </div>
    </div>
  );
}

export default App;
