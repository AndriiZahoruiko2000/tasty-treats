import { Recipe } from "@/types/recipe";
import css from "./RecipeItem.module.css";
import Image from "next/image";
import { FaHeart } from "react-icons/fa";
import { useFavoriteStore } from "@/store/favorites-store";
import { useCartStore } from "@/store/cart-store";

interface RecipeProps {
  recipe: Recipe;
}

const RecipeItem = ({ recipe }: RecipeProps) => {
  const toggleFavorite = useFavoriteStore((s) => s.toggleFavorite);
  const favorites = useFavoriteStore((s) => s.favorites);
  const isFavorite = favorites.some((item) => item._id === recipe._id);
  const addRecipe = useCartStore((s) => s.addRecipe);

  return (
    <li className={css["recipeItem"]} key={recipe._id}>
      <button
        className={css["favoriteButton"]}
        type="button"
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        onClick={() => {
          toggleFavorite(recipe);
        }}
      >
        <FaHeart
          className={
            isFavorite ? css["favoriteIconActive"] : css["favoriteIcon"]
          }
        />
      </button>
      <Image
        className={css["image"]}
        src={recipe.preview}
        alt={recipe.title}
        width={260}
        height={180}
      />
      <div className={css["content"]}>
        <p className={css["category"]}>{recipe.category}</p>
        <h2 className={css["title"]}>{recipe.title}</h2>
        <p className={css["description"]}>{recipe.description}</p>
        <div className={css["footer"]}>
          <p className={css["rating"]}>Rating: {recipe.rating}</p>
          <button
            className={css["cartButton"]}
            type="button"
            onClick={() => {
              addRecipe(recipe);
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </li>
  );
};

export default RecipeItem;
