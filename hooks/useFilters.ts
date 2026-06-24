import { getAreas } from "@/services/areas";
import { getIngredients } from "@/services/ingredients";
import { useQuery } from "@tanstack/react-query";

export const useFilters = () => {
  const filterTime = [10, 20, 30, 40];

  const areasQuery = useQuery({
    queryKey: ["getAreas"],
    queryFn: () => getAreas(),
  });

  const areas = areasQuery.data || [];

  const ingredientsQuery = useQuery({
    queryKey: ["getIngredients"],
    queryFn: () => getIngredients(),
  });

  const ingredients = ingredientsQuery.data || [];

  const timeResult = filterTime.map((item) => {
    return {
      key: `${item} min`,
      value: item.toString(),
    };
  });

  const areasResult = areas.map((item) => {
    return {
      key: item.name,
      value: item._id,
    };
  });

  const ingredientsResult = ingredients.map((item) => {
    return {
      key: item.name,
      value: item._id,
    };
  });

  return [timeResult, areasResult, ingredientsResult];
};
