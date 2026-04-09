// RecipeCard//
import { useNavigate } from "react-router-dom";
import DeleteButton from "./DeleteButton";
import AlertMessage from "./AlertMessage";
import { useState } from "react";
import type { Recipe } from "../types/Recipe";

interface RecipeCardProps {
  recipe: Recipe;
  onDelete: (id: string) => void;   // Function to call when deleting a recipe//
}

// RecipeCard component displays individual recipe information//
const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onDelete }) => {
  const navigate = useNavigate();
  const [alert, setAlert] = useState<{
    message: string;
    type: "success" | "danger" | "warning" | "info";
  } | null>(null);  // State to show temporary alerts//

  // Function to handle Edit button click//
  const handleEdit = () => {
    setAlert({ message: `Editing "${recipe.title}"`, type: "info" });   // Show an alert that the recipe is being edited//
    setTimeout(() => navigate(`/edit/${recipe.id}`), 800);   // Navigate to the edit page with a slight delay to show the alert//
  };

  // Function to handle Delete button click//
  const handleDelete = () => {    
    setAlert({ message: `"${recipe.title}" deleted!`, type: "danger" });  // Show a deletion alert//
    onDelete(recipe.id); // Call the onDelete function passed from parent//
  };

  return (
    <div className="card shadow-sm h-100">
      {recipe.image && (
        <img
          src={recipe.image}
          alt={recipe.title}
          className="card-img-top"
          style={{ maxHeight: "180px", objectFit: "cover" }}
        />
      )}

      <div className="card-body d-flex flex-column">
        {alert && (
          <AlertMessage
            message={alert.message}
            type={alert.type}
            onClose={() => setAlert(null)}
          />
        )}

        <h5 className="card-title mb-2" style={{ color: "#6f4e37" }}>
          {recipe.title}
        </h5>

        <p className="card-text mb-1">
          <strong>Ingredients:</strong> {recipe.ingredients}
        </p>

        <p className="card-text mb-3">
          <strong>Instructions:</strong>{" "}
          {recipe.instructions.length > 100
            ? recipe.instructions.substring(0, 100) + "..."
            : recipe.instructions}
        </p>

        <div className="mt-auto d-flex justify-content-between">
          <button
            className="btn"
            style={{ backgroundColor: "#8c7b75", color: "#eee3e3" }}
            onClick={handleEdit}
          >
            Edit
          </button>

          <DeleteButton onDelete={handleDelete} />
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;