"use client";
import { useFavoriteStore } from "@/store/favorites-store";
import css from "./FavoritesList.module.css";
import RecipeItem from "../RecipeItem/RecipeItem";

const FavoritesList = () => {
  const favorites = useFavoriteStore((s) => s.favorites);

  if (favorites.length === 0) {
    return (
      <div className={css["empty"]}>
        <h2>No favorites yet</h2>
        <p>Click the heart on any recipe to add it here.</p>
      </div>
    );
  }

  return (
    <ul className={css["favoritesList"]}>
      {favorites.map((item) => {
        return <RecipeItem recipe={item} key={item._id} />;
      })}
    </ul>
  );
};

export default FavoritesList;
