function BookCard({ book }) {
  const coverId = book.cover_i;
  const coverImage = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : 'https://via.placeholder.com/150';

  return (
    <div className="book-card">
      <img src={coverImage} alt={book.title} />
      <h3>{book.title}</h3>
      <p>{book.author_name?.[0]}</p>
    </div>
  );
}

export default BookCard;
