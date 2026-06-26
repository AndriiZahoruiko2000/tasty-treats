"use client";
import { useState } from "react";

import FavoritesList from "../FavoritesList/FavoritesList";
import css from "./FavoritePageClient.module.css";
import FavoriteCategory from "../FavouriteCategory/FavoriteCategory";

const FavoritePageClient = () => {
  const [categoryId, setCategoryId] = useState("");

  return (
    <div className={css["favoritePageClient"]}>
      <FavoriteCategory onSelect={setCategoryId} />
      <FavoritesList categoryId={categoryId} />
    </div>
  );
};

export default FavoritePageClient;
