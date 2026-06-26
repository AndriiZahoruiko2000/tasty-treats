"use client";
import { Recipe } from "@/types/recipe";
import css from "./CartItem.module.css";
import Image from "next/image";
import { useCartStore } from "@/store/cart-store";

interface CartItemProps {
  recipe: Recipe;
}

const CartItem = ({ recipe }: CartItemProps) => {
  const deleteRecipe = useCartStore((s) => s.deleteRecipe);
  const addRecipe = useCartStore((s) => s.addRecipe);
  const quantity = useCartStore((s) => s.quantity);
  const itemQuantity = quantity[recipe._id];

  return (
    <li className={css["cartItem"]}>
      <Image
        className={css["image"]}
        src={recipe.preview}
        alt={recipe.title}
        width={180}
        height={140}
      />
      <div className={css["content"]}>
        <div className={css["details"]}>
          <p className={css["category"]}>{recipe.category}</p>
          <h2 className={css["title"]}>{recipe.title}</h2>
          <p className={css["description"]}>{recipe.description}</p>
          <p className={css["rating"]}>Rating: {recipe.rating}</p>
        </div>

        <div className={css["controls"]} aria-label={`${recipe.title} quantity`}>
          <button
            className={css["quantityButton"]}
            type="button"
            aria-label={`Remove one ${recipe.title}`}
            onClick={() => {
              deleteRecipe(recipe._id);
            }}
          >
            -
          </button>
          <span className={css["quantity"]}>{itemQuantity}</span>
          <button
            className={css["quantityButton"]}
            type="button"
            aria-label={`Add one ${recipe.title}`}
            onClick={() => {
              addRecipe(recipe);
            }}
          >
            +
          </button>
        </div>
      </div>
    </li>
  );
};

export default CartItem;
