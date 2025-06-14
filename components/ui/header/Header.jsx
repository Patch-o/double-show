import CartBtn from "./CartBtn";
import styles from "./header.module.scss";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className={styles.header}>
      <div>
        <Logo />
      </div>
      <div>
        <CartBtn />
      </div>
    </header>
  );
}
