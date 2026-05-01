export interface Ingredient {
  name: string;
  amount: string;
}

export interface Recipe {
  id: number;
  title: string;
  category: string;
  time_minutes: number;
  ingredients: Ingredient[];
  steps: string[];
}
