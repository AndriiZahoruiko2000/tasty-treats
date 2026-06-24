"use client";

import { useQuery } from "@tanstack/react-query";
import css from "./PopularRecipes.module.css";
import { getPopularRecipes } from "@/services/recipes";

const PopularRecipes = () => {
  const popularRecipesQuery = useQuery({
    queryKey: ["getPopularRecipes"],
    queryFn: () => getPopularRecipes(),
  });

  const popularRecipes = popularRecipesQuery.data || [];

  return (
    <div className={css["popularRecipes"]}>
      <h1>Popular</h1>
      <ul>
        {popularRecipes.map((recipe) => {
          return <li key={recipe._id}>{recipe.title}</li>;
        })}
      </ul>
    </div>
  );
};

export default PopularRecipes;
