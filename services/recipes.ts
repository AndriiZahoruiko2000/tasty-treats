import { Category } from "@/types/category";
import { serverAPI } from "./server-config";
import { PopularRecipes, RecipeParams, RecipeResponse } from "@/types/recipe";

export const getCategories = async () => {
  const response = await serverAPI.get<Category[]>("/categories");
  return response.data;
};

export const getRecipes = async (params?: RecipeParams) => {
  const response = await serverAPI.get<RecipeResponse>("/recipes", { params });
  return response.data;
};

export const getPopularRecipes = async () => {
  const response = await serverAPI.get<PopularRecipes[]>("/recipes/popular");
  return response.data;
};
