"use client";
import { useOnboarding } from "../../../lib/stores/onboardingStore";
import { motion } from "motion/react";
import styles from "./cart.module.scss";
import { useCartStore } from "../../../lib/stores/cartStore";
import Image from "next/image";

const cartVariants = {
  closed: { opacity: 0, scaleX: 0, originX: 1 },
  open: { opacity: 1, scaleX: 1, originX: 1 },
};

export default function Cart() {
  const { cart, toggleCart } = useOnboarding();
  const items = useCartStore((state) => state.items);
  const totalPrice = useCartStore(state => state.getTotalPrice());
  return (
    <motion.div
      initial="closed"
      animate={cart ? "open" : "closed"}
      variants={cartVariants}
      className={styles.cartContainer}
    >
      <button className={styles.closeBtn} onClick={toggleCart}>
        Close
      </button>

      <div className={styles.cartWrap}>
        <div className={styles.itemContainer}>
          {items.map((item, index) => (
            <div key={index} className={styles.itemWrap}>
              <div className={styles.itemInfo}>
                <Image
                  src={item.img}
                  alt={item.name}
                  height={300}
                  width={300}
                  className={styles.itemImg}
                />
                <div className={styles.itemDetail}>
                  <div>{item.name}</div>
                  <div>{item.price} €</div>
                </div>
              </div>
              <div className={styles.itemSize}> <span >Size:</span> {item.size}</div>
              <div className={styles.itemQuant}> <button>-</button> {item.quantity} <button >+</button> </div>
            </div>
          ))}
        </div>
        <div className={styles.subTotal}>
          <h4>Subtotal</h4>
          <h4>{totalPrice.toFixed(2)} €</h4>
        </div>
        <button className={styles.checkBtn}>Checkout</button>
      </div>
    </motion.div>
  );
}
