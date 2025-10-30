// src/components/RecipeList.js
import React from "react";

function RecipeList({ recipes }) {
  if (!recipes || recipes.length === 0) {
    return <p>No recipes found. Try searching something else!</p>;
  }

  return (
    <div style={styles.grid}>
      {recipes.map((recipe) => (
        <div key={recipe.idMeal} style={styles.card}>
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            style={styles.image}
          />
          <h3>{recipe.strMeal}</h3>
          <p>
            <strong>Category:</strong> {recipe.strCategory}
          </p>
          <a
            href={recipe.strSource || "#"}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.link}
          >
            View Recipe
          </a>
        </div>
      ))}
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "30px",
    padding: "0 40px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    borderRadius: "10px",
  },
  link: {
    display: "inline-block",
    marginTop: "10px",
    color: "#007BFF",
    textDecoration: "none",
  },
};

export default RecipeList;
