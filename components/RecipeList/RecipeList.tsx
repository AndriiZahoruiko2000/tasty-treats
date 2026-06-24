"use client";
import { useQuery } from "@tanstack/react-query";
import css from "./RecipeList.module.css";
import { getRecipes } from "@/services/recipes";
import { useRecipeStore } from "@/store/recipe-store";

import Recipe from "../RecipeItem/RecipeItem";
import { useParams } from "next/navigation";
import FilterForm from "../FilterForm/FilterForm";

const RecipeList = () => {
  const params = useRecipeStore((s) => s.params);
  const urlParams = useParams<{ category: string }>();
  const { category } = urlParams;

  const recipesQuery = useQuery({
    queryKey: ["getRecipes", { ...params, category }],
    queryFn: () => getRecipes({ ...params, category }),
  });

  const recipes = recipesQuery.data?.results || [];

  return (
    <div className={css["recipeList"]}>
      <FilterForm />
      <ul>
        {recipes.map((recipe) => {
          return <Recipe key={recipe._id} recipe={recipe} />;
        })}
      </ul>
    </div>
  );
};

export default RecipeList;
