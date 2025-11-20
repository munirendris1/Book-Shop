import React, { useState, useEffect } from "react";
import TopBar from "../components/TopBar";
import BooksGrid from "../components/BooksGrid";

function ShopPage() {
  const [searchTerm, setSearchTerm] = useState("programming");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const categoryQuery = selectedCategory !== "All" ? `+subject:${selectedCategory}` : "";
      const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${searchTerm}${categoryQuery}`
      );
      const data = await response.json();

      const cleaned =
        data.items?.map((item) => ({
          id: item.id,
          title: item.volumeInfo.title,
          authors: item.volumeInfo.authors || ["Unknown"],
          thumbnail: item.volumeInfo.imageLinks?.thumbnail || "",
        })) || [];

      setBooks(cleaned);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [searchTerm, selectedCategory]);

  return (
    <div>
      {/* This is the new top bar menu */}
      <TopBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Books Grid */}
      <BooksGrid books={books} loading={loading} />
    </div>
  );
}

export default ShopPage;
