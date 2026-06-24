import css from "./page.module.css";
import RecipeList from "@/components/RecipeList/RecipeList";

const Page = () => {
  return (
    <div className={css["page"]}>
      <RecipeList />
    </div>
  );
};

export default Page;
