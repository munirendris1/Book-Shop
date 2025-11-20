import React from "react";
import BookCard from "./BookCard";
import "./BooksGrid.css";

function BooksGrid({ books, loading }) {
  if (loading) return <h2>Loading...</h2>;

  if (books.length === 0) return <h2>No results found</h2>;

  return (
    <div className="books-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BooksGrid;
