import React from "react";

function SearchBar({ query, setQuery, fetchRecipes }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    fetchRecipes();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search recipes..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
