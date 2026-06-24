"use client";
import { useFilters } from "@/hooks/useFilters";
import CustomSelector from "../CustomSelector/CustomSelector";
import css from "./FilterForm.module.css";
import { useEffect, useState } from "react";
import CustomSearch from "../CustomSearch/CustomSearch";
import { useRecipeStore } from "@/store/recipe-store";

const FilterForm = () => {
  const setParams = useRecipeStore((s) => s.setParams);
  const clearParams = useRecipeStore((s) => s.clearParams);

  const [timeResult, areasResult, ingredientsResult] = useFilters();
  const [timeValue, setTimeValue] = useState("");
  const [areasValue, setAreasValue] = useState("");
  const [ingredientsValue, setIngredientsValue] = useState("");
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    setParams({
      title: searchValue,
      area: areasValue,
      ingredient: ingredientsValue,
      time: timeValue,
    });
  }, [timeValue, areasValue, ingredientsValue, searchValue]);

  return (
    <div className={css["filterForm"]}>
      <CustomSearch onChange={setSearchValue} />
      <CustomSelector options={timeResult} onSelect={setTimeValue} />
      <CustomSelector options={areasResult} onSelect={setAreasValue} />
      <CustomSelector
        options={ingredientsResult}
        onSelect={setIngredientsValue}
      />
      <button
        onClick={() => {
          clearParams();
        }}
      >
        Clear params
      </button>
    </div>
  );
};

export default FilterForm;
