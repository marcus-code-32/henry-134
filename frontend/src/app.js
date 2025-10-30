import React, { useState } from "react";
import axios from "axios";

function App() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);

  const searchRecipes = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/recipes/search?q=${query}`);
      setRecipes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center", padding: "30px" }}>
      <h1>🍲 Recipe Finder</h1>

      <input
        type="text"
        placeholder="Search recipes..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "10px", width: "250px", marginRight: "10px" }}
      />
      <button onClick={searchRecipes} style={{ padding: "10px 20px" }}>
        Search
      </button>

      <div style={{ marginTop: "30px" }}>
        {recipes.length === 0 ? (
          <p>No recipes found. Try searching!</p>
        ) : (
          recipes.map((recipe) => (
            <div
              key={recipe.idMeal}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "15px",
                margin: "10px auto",
                width: "300px",
              }}
            >
              <h3>{recipe.strMeal}</h3>
              <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                style={{ width: "100%", borderRadius: "10px" }}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
