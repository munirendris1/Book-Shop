import React from "react";
import "./TopBar.css";

const categories = ["All", "Art", "Business", "Kids", "Biography"];

function TopBar({ searchTerm, setSearchTerm, selectedCategory, setSelectedCategory }) {
  return (
    <div className="topbar">
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search books..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {/* Categories Menu */}
      <div className="topbar-categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TopBar;
