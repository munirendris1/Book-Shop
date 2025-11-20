import React from "react";
import "./BookCard.css";

function BookCard({ book }) {
  return (
    <div className="book-card">
      <img
        src={book.thumbnail || "https://via.placeholder.com/150"}
        alt={book.title}
        className="book-img"
      />
      <h3 className="book-title">{book.title}</h3>
      <p className="book-author">{book.authors.join(", ")}</p>
    </div>
  );
}

export default BookCard;
