import { Category } from "@/types/category";
import { serverAPI } from "./server-config";

export const getIngredients = async () => {
  const response = await serverAPI.get<Category[]>("/ingredients");
  return response.data;
};
