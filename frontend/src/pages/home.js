// src/pages/Home.js
import React, { useState } from "react";
import axios from "axios";
import RecipeList from "../components/RecipeList";

function Home() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchRecipes = async () => {
    if (!query.trim()) return;
    setLoading(true);

    try {
      const res = await axios.get(`http://localhost:5000/api/recipes/search?q=${query}`);
      setRecipes(res.data);
    } catch (err) {
      console.error("Error fetching recipes:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🍲 Recipe Finder</h1>

      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="Search recipes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={styles.input}
        />
        <button onClick={searchRecipes} style={styles.button}>
          Search
        </button>
      </div>

      {loading ? (
        <p>Loading recipes...</p>
      ) : (
        <RecipeList recipes={recipes} />
      )}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Poppins, sans-serif",
    textAlign: "center",
    padding: "30px",
  },
  heading: {
    color: "#333",
  },
  searchBox: {
    marginTop: "20px",
  },
  input: {
    padding: "10px",
    width: "250px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginRight: "10px",
  },
  button: {
    padding: "10px 20px",
    border: "none",
    backgroundColor: "#007BFF",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Home;
