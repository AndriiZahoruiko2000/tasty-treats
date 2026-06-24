import { Recipe } from "@/types/recipe";
import css from "./RecipeItem.module.css";
import Image from "next/image";
import { FaHeart } from "react-icons/fa";
import { useFavoriteStore } from "@/store/favorites-store";

interface RecipeProps {
  recipe: Recipe;
}

const RecipeItem = ({ recipe }: RecipeProps) => {
  const toggleFavorite = useFavoriteStore((s) => s.toggleFavorite);
  const favorites = useFavoriteStore((s) => s.favorites);
  const isFavorite = favorites.some((item) => item._id === recipe._id);

  return (
    <li
      className={css["recipeItem"]}
      key={recipe._id}
      onClick={() => {
        toggleFavorite(recipe);
      }}
    >
      <button className={css["favoriteButton"]} type="button">
        <FaHeart className={isFavorite ? css["favoriteIconActive"] : css["favoriteIcon"]} />
      </button>
      <Image src={recipe.preview} alt="recipe info" width={200} height={200} />
      <p>{recipe.title}</p>
      <p>{recipe.category}</p>
      <p>{recipe.description}</p>
      <p>{recipe.rating}</p>
    </li>
  );
};

export default RecipeItem;
