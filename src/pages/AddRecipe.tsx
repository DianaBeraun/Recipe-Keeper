// AddRecipe.tsx
import { useState } from "react";
import { createRecipe } from "../services/api";
import { useNavigate } from "react-router-dom";
import type { CreateRecipeInput } from "../types/Recipe";

function AddRecipe() {
  // State for form fields//
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState("");

  const navigate = useNavigate();

  // Handle form submission//
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prepare new recipe object//
    const newRecipe: CreateRecipeInput = {
      title,
      ingredients,
      instructions,
      image,
    };

    try {
      // Call API to create recipe//
      await createRecipe(newRecipe);

      // Redirect to recipes page//
      navigate("/recipes");
    } catch (error) {
      console.error("Failed to create recipe:", error);
      alert("There was an error creating the recipe.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-start mt-5"
      style={{
        backgroundColor: "#f8f4f0", // subtle beige/cream background//
        minHeight: "80vh",
        paddingTop: "30px",
        paddingBottom: "30px",
      }}
    >
      <div className="card shadow-sm" style={{ maxWidth: "600px", width: "100%" }}>
        <div className="card-body p-4">
          <h2 className="card-title mb-4 text-center" style={{ color: "#6f4e37" }}>Add a New Recipe</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                type="text"
                className="form-control"
                placeholder="Recipe title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Ingredients</label>
              <textarea
                className="form-control"
                placeholder="List ingredients separated by commas"
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                rows={4}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Instructions</label>
              <textarea
                className="form-control"
                placeholder="Step by step instructions"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                rows={5}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Image URL</label>
              <input
                type="url"
                className="form-control"
                placeholder="Paste image URL here"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>

            {image && (
              <div className="mb-3 text-center">
                <img
                  src={image}
                  alt="Recipe preview"
                  className="img-fluid rounded"
                  style={{ maxHeight: "180px" }}
                />
              </div>
            )}

            <button
              type="submit"
              className="btn btn-secondary w-100"
              style={{ backgroundColor: "#8c7b75", borderColor: "#8c7b75" }}
            >
              Add Recipe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddRecipe;