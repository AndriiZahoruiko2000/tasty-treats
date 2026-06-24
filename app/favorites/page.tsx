import FavoritesList from "@/components/FavoritesList/FavoritesList";
import css from "./page.module.css";

const Page = () => {
  return (
    <div className={css["page"]}>
      <div className={css["heading"]}>
        <h1>Favorites</h1>
        <p>Your saved recipes are collected here.</p>
      </div>
      <FavoritesList />
    </div>
  );
};

export default Page;
