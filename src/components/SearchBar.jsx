import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  function submit(e) {
    e.preventDefault();
    onSearch(value.trim());
  }

  return (
    <form className="search" onSubmit={submit}>
      <input
        className="search-input"
        placeholder="Search by book title (e.g. 'The Hobbit')"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="Search books"
      />
      <button className="btn" type="submit">Search</button>
    </form>
  );
}
