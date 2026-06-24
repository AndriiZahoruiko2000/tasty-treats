import CategoryFilter from "@/components/CategoryFilter/CategoryFilter";

import css from "./layout.module.css";
import PopularRecipes from "@/components/PopularRecipes/PopularRecipes";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className={css["layout"]}>
      <div className={css["aside"]}>
        <CategoryFilter />
        <PopularRecipes />
      </div>
      {children}
    </div>
  );
};

export default Layout;
