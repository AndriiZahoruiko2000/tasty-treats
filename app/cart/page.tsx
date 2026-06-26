import CartList from "@/components/CartList/CartList";
import css from "./page.module.css";

const Page = () => {
  return (
    <main className={css["page"]}>
      <div className={css["heading"]}>
        <h1>Cart</h1>
        <p>Review your selected recipes and adjust quantities before cooking.</p>
      </div>
      <CartList />
    </main>
  );
};

export default Page;
