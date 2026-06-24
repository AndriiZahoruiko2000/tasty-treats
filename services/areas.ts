import { Category } from "@/types/category";
import { serverAPI } from "./server-config";

export const getAreas = async () => {
  const response = await serverAPI.get<Category[]>("/areas");
  return response.data;
};
