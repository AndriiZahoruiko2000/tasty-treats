import { Recipe } from "@/types/recipe";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartStore {
  quantity: Record<string, number>;
  cart: Recipe[];
  addRecipe: (recipe: Recipe) => void;
  deleteRecipe: (id: string) => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (setStore) => {
      return {
        quantity: {},
        cart: [],

        addRecipe: (newValue) => {
          setStore((store) => {
            const currentQuantity = store.quantity[newValue._id];
            if (currentQuantity > 0) {
              return {
                quantity: {
                  ...store.quantity,
                  [newValue._id]: currentQuantity + 1,
                },
              };
            } else {
              return {
                cart: [...store.cart, newValue],
                quantity: { ...store.quantity, [newValue._id]: 1 },
              };
            }
          });
        },

        deleteRecipe: (id: string) => {
          setStore((store) => {
            const currentQuantity = store.quantity[id];
            if (currentQuantity <= 1) {
              return {
                quantity: {
                  ...store.quantity,
                  [id]: 0,
                },
                cart: store.cart.filter((item) => item._id !== id),
              };
            } else {
              return {
                quantity: { ...store.quantity, [id]: currentQuantity - 1 },
              };
            }
          });
        },
      };
    },
    { name: "CartList" },
  ),
);
