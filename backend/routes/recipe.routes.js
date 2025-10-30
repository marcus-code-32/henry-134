import express from "express";
import axios from "axios";

const router = express.Router();

router.get("/search", async (req, res) => {
  const { q } = req.query; // e.g., /api/recipes/search?q=pasta

  try {
    const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${q}`);
    res.json(response.data.meals || []);
  } catch (err) {
    res.status(500).json({ message: "Error fetching recipes" });
  }
});

export default router;
