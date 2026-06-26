"use client";
import { useFavoriteStore } from "@/store/favorites-store";
import css from "./FavoritesList.module.css";
import RecipeItem from "../RecipeItem/RecipeItem";

interface FavoritesListProps {
  categoryId: string;
}

const FavoritesList = ({ categoryId }: FavoritesListProps) => {
  const favorites = useFavoriteStore((s) => s.favorites);
  const filtered = favorites.filter((item) => item.category === categoryId);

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
      {filtered.map((item) => {
        return <RecipeItem recipe={item} key={item._id} />;
      })}
    </ul>
  );
};

export default FavoritesList;
