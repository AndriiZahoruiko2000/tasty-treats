"use client";
import { useCartStore } from "@/store/cart-store";
import css from "./CartList.module.css";
import CartItem from "../CartItem/CartItem";

const CartList = () => {
  const cart = useCartStore((s) => s.cart);

  if (cart.length === 0) {
    return (
      <section className={css["empty"]}>
        <h2>Your cart is empty</h2>
        <p>Add recipes to your cart and they will appear here.</p>
      </section>
    );
  }

  return (
    <section className={css["cartList"]} aria-label="Cart recipes">
      <ul className={css["list"]}>
        {cart.map((item) => {
          return <CartItem key={item._id} recipe={item} />;
        })}
      </ul>
    </section>
  );
};

export default CartList;
