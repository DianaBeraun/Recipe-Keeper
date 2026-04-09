// RecipeList.tsx
import { useEffect, useState } from "react";
import { getRecipes, deleteRecipe } from "../services/api";
import RecipeCard from "./RecipeCard";
import type { Recipe } from "../types/Recipe";

// This component fetches and displays all recipes//
const RecipeList: React.FC = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);  // State for recipes//
  const [loading, setLoading] = useState(true); // loading state//

  // Fetch recipes from API//
  const fetchRecipes = async () => {
    try {
      const res = await getRecipes();
      setRecipes(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching recipes:", error);
      setLoading(false);
    }
  };

  // Run once when component loads//
  useEffect(() => {
    fetchRecipes();
  }, []);

  // Handle delete action//
  const handleDelete = async (id: string) => {
    try {
      await deleteRecipe(id);
      setRecipes(recipes.filter((r) => r.id !== id)); // faster UI update
    } catch (error) {
      console.error("Error deleting recipe:", error);
    }
  };

  // Loading state//
  if (loading) {
    return <div className="container mt-4">Loading recipes...</div>;
  }

  
  return (
    <div className="container mt-4">
      <h2 className="mb-4" style={{ color: "#6f4e37" }}>
        All Recipes
      </h2>

      {recipes.length === 0 && <p>No recipes available.</p>}

      <div className="row">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="col-md-4 mb-4">
            <RecipeCard
              recipe={recipe}
              onDelete={handleDelete}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipeList;