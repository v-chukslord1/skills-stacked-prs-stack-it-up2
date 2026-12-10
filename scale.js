import { recipe } from "./recipe.js";

export function scale(factor) {
  return {
    name: recipe.name,
    servings: recipe.servings * factor,
    ingredients: Object.fromEntries(
      Object.entries(recipe.ingredients).map(([item, quantity]) => [item, quantity * factor])
    ),
  };
}
