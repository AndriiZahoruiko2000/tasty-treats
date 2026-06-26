"use client";
import Link from "next/link";
import css from "./Header.module.css";
import { useCartStore } from "@/store/cart-store";

const Header = () => {
  const quantity = useCartStore((s) => s.quantity);
  const arr = Object.values(quantity);
  const sum = arr.reduce((acc, el) => {
    return acc + el;
  }, 0);
  return (
    <header className={css["header"]}>
      <nav className={css["nav"]}>
        <Link className={css["logo"]} href={"/"}>
          Tasty Treats
        </Link>
        <ul className={css["links"]}>
          <li>
            <Link href={"/"}>Home</Link>
          </li>
          <li>
            <Link href={"/favorites"}>Favorites</Link>
          </li>
          <li className={css["cartLinkItem"]}>
            <Link href={"/cart"}>Cart</Link>
            {sum > 0 && <span className={css["cartBadge"]}>{sum}</span>}
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
