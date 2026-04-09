import React, { useState, useEffect } from 'react';
import { Form, Button } from 'react-bootstrap';
import { createRecipe, updateRecipe, getRecipe } from "../services/api";
import type { CreateRecipeInput, Recipe } from "../types/Recipe";

interface RecipeFormProps {
  recipeId?: string; // Optional: If provided, form will edit existing recipe//
  onSuccess: () => void; // Callback after create/update//
}

const RecipeForm: React.FC<RecipeFormProps> = ({ recipeId, onSuccess }) => {
  const [name, setName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [loading, setLoading] = useState(false);

  // If recipeId is provided, fetch existing data to prefill form//
  useEffect(() => {
    const fetchRecipe = async () => {
      if (recipeId) {
        setLoading(true);
        const response = await getRecipe(recipeId);
        setName(response.data.title);  // Map `title` to `name` field//
        setIngredients(response.data.ingredients);
        setInstructions(response.data.instructions);
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [recipeId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Correctly map name to title, and pass ingredients, instructions//
    const recipeData: CreateRecipeInput = {
      title: name,  // Map name to title//
      ingredients,
      instructions,
      image: "",     // Or provide an actual image value if applicable//
    };

    try {
      if (recipeId) {
        // For updating, merge `recipeData` with `id`//
        const updatedRecipe: Recipe = { ...recipeData, id: recipeId }; // Merge `id` with `recipeData`
        await updateRecipe(recipeId, updatedRecipe);
      } else {
        // For creating, pass `recipeData` as `CreateRecipeInput`//
        await createRecipe(recipeData);
      }

      onSuccess(); // Refresh list or navigate//
      setName('');
      setIngredients('');
      setInstructions('');
    } catch (error) {
      console.error('Error saving recipe:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Recipe Name</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter recipe name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Ingredients</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          placeholder="Enter ingredients"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Instructions</Form.Label>
        <Form.Control
          as="textarea"
          rows={5}
          placeholder="Enter instructions"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          required
        />
      </Form.Group>

      <Button type="submit" disabled={loading}>
        {loading ? 'Saving...' : recipeId ? 'Update Recipe' : 'Create Recipe'}
      </Button>
    </Form>
  );
};

export default RecipeForm;