import { RecipeParams } from "@/types/recipe";
import { create } from "zustand";

interface ExampleStore {
  params: RecipeParams;
  setParams: (newValue: RecipeParams) => void;
  clearParams: () => void;
}

export const useRecipeStore = create<ExampleStore>()((setStore) => {
  return {
    params: {},

    setParams: (newValue) => {
      setStore({ params: newValue });
    },
    clearParams: () => {
      setStore({ params: {} });
    },
  };
});
