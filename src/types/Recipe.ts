// This defines the shape of a Recipe object
export interface Recipe {
  id: string;    //unique id for each recipe
  title: string;  //recipe name
  ingredients: string;  // list of ingredients
  instructions: string;   // preparation instructions
  image: string;
}

export type CreateRecipeInput = {
  title: string;
  ingredients: string;
  instructions: string;
  image: string;
};