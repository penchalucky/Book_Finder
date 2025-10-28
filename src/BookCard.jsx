function BookCard({ book }) {
  const coverId = book.cover_i;
  const coverImage = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/150";

  const openLibraryUrl = book.key
    ? `https://openlibrary.org${book.key}`
    : "#";

  return (
    <div className="book-card">
      <a href={openLibraryUrl} target="_blank" rel="noopener noreferrer">
        <img src={coverImage} alt={book.title} />
        <h3>{book.title}</h3>
        <p>{book.author_name?.[0] || "Unknown Author"}</p>
      </a>
    </div>
  );
}

export default BookCard;
