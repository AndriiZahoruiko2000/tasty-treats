export interface RecipeParams {
  title?: string;
  category?: string;
  area?: string;
  ingredient?: string;
  time?: string;
  page?: number;
  limit?: number;
}

export interface Recipe {
  _id: string;
  title: string;
  category: string;
  description: string;
  preview: string;
  rating: number;
}

export interface RecipeResponse {
  page: number;
  perPage: number;
  totalPages: number;
  results: Recipe[];
}

export interface PopularRecipes {
  _id: string;
  title: string;
  category: string;
  description: string;
  popularity: number;
}
