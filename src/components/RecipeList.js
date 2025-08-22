import React from "react";
import RecipeCard from "./RecipeCard";

function RecipeList({ recipes }) {
  if (!recipes.length) return <p>No recipes found.</p>;

  return (
    <div className="recipe-list">
      {recipes.map((item, index) => (
        <RecipeCard key={index} recipe={item.recipe} />
      ))}
    </div>
  );
}

export default RecipeList;
