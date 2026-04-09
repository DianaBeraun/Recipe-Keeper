// Recipes.tsx//
import { useState, useEffect } from "react";
import RecipeCard from "../components/RecipeCard";
import { getRecipes, deleteRecipe } from "../services/api";
import type { Recipe } from "../types/Recipe";
import SearchBar from "../components/SearchBar";

export default function Recipes() {
  // -----------------------------
  // State hooks at the top level//
  // -----------------------------
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);

  // -----------------------------
  // Fetch all recipes from API//
  // -----------------------------
  const fetchRecipes = async () => {
    try {
      const res = await getRecipes();
      setRecipes(res.data);
      setFilteredRecipes(res.data); // initialize filtered recipes//
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch recipes:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  // -----------------------------
  // Handle recipe deletion//
  // -----------------------------
  const handleDelete = async (id: string) => {
    try {
      await deleteRecipe(id); // Delete from API//
      const updated = recipes.filter((r) => r.id !== id);
      setRecipes(updated);
      setFilteredRecipes(updated); // also update filtered list//
    } catch (error) {
      console.error("Failed to delete recipe:", error);
    }
  };

  // -----------------------------
  // Show loading message if fetching//
  // -----------------------------
  if (loading) {
    return <div className="container mt-4">Loading recipes...</div>;
  }

  // -----------------------------
  // JSX output//
  // -----------------------------
  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Recipes List</h2>

      {/* Search bar */}
      <SearchBar
        onSearch={(query) => {
          const lower = query.toLowerCase();
          setFilteredRecipes(
            recipes.filter(
              (r) =>
                r.title.toLowerCase().includes(lower) ||
                r.ingredients.toLowerCase().includes(lower)
            )
          );
        }}
      />

      {filteredRecipes.length === 0 && <p>No recipes available.</p>}

      <div className="row">
        {filteredRecipes.map((recipe) => (
          <div key={recipe.id} className="col-md-4 mb-4">
            <RecipeCard recipe={recipe} onDelete={handleDelete} />
          </div>
        ))}
      </div>
    </div>
  );
}