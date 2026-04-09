import axios from "axios";
import type { Recipe, CreateRecipeInput } from "../types/Recipe";


// Base URL for MockAPI//
const API_URL = "https://69cf172e33a09f831b7e2642.mockapi.io/recipes";

// GET all recipes//
export const getRecipes = async () => {
  return await axios.get<Recipe[]>(API_URL);
};

// GET one recipe//
export const getRecipe = async (id: string) => {
  return await axios.get<Recipe>(`${API_URL}/${id}`);
};

// CREATE recipe//
export const createRecipe = async (data: CreateRecipeInput) => {
  return await axios.post<Recipe>(API_URL, data);
};

// UPDATE a recipe//
export const updateRecipe = async (id: string, data: Recipe) => {
  return await axios.put<Recipe>(`${API_URL}/${id}`, data);
};

// DELETE recipe//
export const deleteRecipe = async (id: string) => {
  return await axios.delete(`${API_URL}/${id}`);
};


