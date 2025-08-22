import React from "react";

function RecipeCard({ recipe }) {
  if (!recipe || !recipe.image) return null;

  return (
    <div className="recipe-card">
      <img src={recipe.image} alt={recipe.title} />
      <h3>{recipe.title}</h3>
      {recipe.sourceUrl && (
        <a
          href={recipe.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="recipe-link"
        >
          View Recipe →
        </a>
      )}
    </div>
  );
}

export default RecipeCard;
