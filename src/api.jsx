// src/api.jsx
export const searchBooks = async (query) => {
  if (!query) return [];

  const response = await fetch(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }

  const data = await response.json();
  return data.docs; // return the 'docs' array (the list of books)
};
