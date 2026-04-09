import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRecipe, updateRecipe } from "../services/api";
import type { Recipe } from "../types/Recipe";

function EditRecipe() {
  // Get the recipe ID from the URL//
  const { id } = useParams<{ id: string }>();

  // Used to navigate after updating//
  const navigate = useNavigate();

  // State to store the recipe being edited//
  const [recipe, setRecipe] = useState<Recipe>({
    id: "", // initialize to match Recipe type
    title: "",
    ingredients: "",
    instructions: "",
    image: "" //  FIX: include image (required in your type)//
  });

  // Fetch recipe when component loads//
  useEffect(() => {
    fetchRecipe();
  }, []);

  // Function to get a single recipe from API//
  const fetchRecipe = async () => {
    if (!id) return; // safety check//

    const res = await getRecipe(id);
    setRecipe(res.data); // set state with API data//
  };

  // Handle input changes//
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    // Update the specific field in state//
    setRecipe({ ...recipe, [e.target.name]: e.target.value });
  };

  // Handle form submission (create or update)//
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!id) return; // safety check//

    // Send updated recipe to API//
    await updateRecipe(id, recipe);

    // Navigate back to recipes page//
    navigate("/recipes");
  };

  return (
    <div className="container">
      <h2>Edit Recipe</h2>

      <form onSubmit={handleSubmit}>
          Tittle
        <input  //recipe title//
          className="form-control my-2"
          placeholder="Title"
          name="title"
          value={recipe.title}
          onChange={handleChange}
        />
          Ingredients
        <input  //Ingredients//
          className="form-control my-2"
          placeholder="Ingredients"
          name="ingredients"
          value={recipe.ingredients}
          onChange={handleChange}
        />
          Instructions
        <textarea //instructions//
          className="form-control my-2"
          placeholder="Instructions"
          name="instructions"
          value={recipe.instructions}
          onChange={handleChange}
        />
         Image Field
        <input  //image field//
          className="form-control my-2"
          placeholder="Image URL"
          name="image"
          value={recipe.image}
          onChange={handleChange}
        />

       {/* Submit button */}
        <button className="btn btn-success">
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default EditRecipe;