import FavoritePageClient from "@/components/FavoritePageClient/FavoritePageClient";
import css from "./page.module.css";

const Page = () => {
  return (
    <div className={css["page"]}>
      <div className={css["heading"]}>
        <h1>Favorites</h1>
        <p>Your saved recipes are collected here.</p>
      </div>
      <FavoritePageClient />
    </div>
  );
};

export default Page;
