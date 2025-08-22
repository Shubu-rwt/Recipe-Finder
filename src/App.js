import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import RecipeCard from "./components/RecipeCard";   // ✅ import RecipeCard
import "./App.css";

const API_KEY = "7aa79afb34bb4188a2f161ca054dd842"; // 🔑 Replace with your Spoonacular API key

function App() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch recipes from Spoonacular
  const fetchRecipes = async () => {
  setLoading(true);
  try {
    const response = await fetch(
      `https://api.spoonacular.com/recipes/complexSearch?query=${query}&number=12&addRecipeInformation=true&apiKey=${API_KEY}`
    );
    const data = await response.json();
    console.log("API Response:", data);
    setRecipes(data.results || []);
  } catch (error) {
    console.error("Error fetching recipes:", error);
    setRecipes([]);
  }
  setLoading(false);
};

  return (
    <div className="App">
      <h1>🍲 Recipe Finder</h1>

      <SearchBar query={query} setQuery={setQuery} fetchRecipes={fetchRecipes} />

      {loading && <p>Loading...</p>}

      <div className="recipes">
        {recipes.length > 0 ? (
          recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))
        ) : (
          !loading && <p className="line">No recipes found. Try searching!</p>
        )}
      </div>
    </div>
  );
}

export default App;
