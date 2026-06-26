"use client";
import { useQuery } from "@tanstack/react-query";
import css from "./FavoriteCategory.module.css";
import { getCategories } from "@/services/recipes";

interface FavoriteCategoryProps {
  onSelect: (id: string) => void;
}

const FavoriteCategory = ({ onSelect }: FavoriteCategoryProps) => {
  const categoryQuery = useQuery({
    queryKey: ["getCategories"],
    queryFn: () => getCategories(),
  });

  const categories = categoryQuery.data || [];

  return (
    <div className={css["favoriteCategory"]}>
      <ul>
        {categories.map((category) => {
          return (
            <li
              key={category._id}
              onClick={() => {
                onSelect(category.name);
              }}
            >
              {category.name}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FavoriteCategory;
