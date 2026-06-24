import Link from "next/link";
import css from "./Header.module.css";

const Header = () => {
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
        </ul>
      </nav>
    </header>
  );
};

export default Header;
