import { Recipe } from "@/types/recipe";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoriteStore {
  favorites: Recipe[];
  toggleFavorite: (newValue: Recipe) => void;
}

export const useFavoriteStore = create<FavoriteStore>()(
  persist(
    (setStore) => {
      return {
        favorites: [],

        toggleFavorite: (newValue) => {
          setStore((store) => {
            const hasItem = store.favorites.some(
              (item) => item._id === newValue._id,
            );

            if (!hasItem) {
              return { favorites: [...store.favorites, newValue] };
            } else {
              const copy = store.favorites.filter(
                (item) => item._id !== newValue._id,
              );

              return { favorites: [...copy] };
            }
          });
        },
      };
    },
    { name: "Favorites" },
  ),
);
