"use client";
import { useQuery } from "@tanstack/react-query";
import css from "./CategoryFilter.module.css";
import { getCategories } from "@/services/recipes";
import Link from "next/link";

const CategoryFilter = () => {
  const categoryQuery = useQuery({
    queryKey: ["getCategories"],
    queryFn: () => getCategories(),
  });

  const categories = categoryQuery.data || [];

  return (
    <div className={css["categoryFilter"]}>
      <button>All categories</button>
      <ul>
        {categories.map((category) => {
          return (
            <li key={category._id}>
              <Link href={`/${category.name}`}>{category.name}</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default CategoryFilter;
