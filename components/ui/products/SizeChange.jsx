import { motion } from "motion/react";
import { useOnboarding } from "../../../lib/stores/onboardingStore";
import { productList } from "../../../lib/products/productList";
import styles from "./sizeChange.module.scss";
import { useMemo, useState } from "react";
import { useCartStore } from "../../../lib/stores/cartStore";

const variants = {
  closed: { opacity: 0 },
  open: { opacity: 1 },
};

export default function SizeChange() {
  const [selectedSize, setSize] = useState("");

  const { products, step, sizesToRender, setPath, setPants, animateGlb } =
    useOnboarding();

  const addItem = useCartStore((state) => state.addItem);

  console.log(sizesToRender);

  return (
    <motion.div
      initial="closed"
      animate={!products && step >= 5 && animateGlb ? "open" : "closed"}
      variants={variants}
      className={styles.sizeWrap}
    >
      Sizes:
      {sizesToRender.map((s) => (
        <button
          key={s.size}
          className={
            selectedSize === s.size ? styles.sizeActive : styles.sizeBtn
          }
          onClick={() => {
            if (s.glbURL.includes("/pants/")) {
              setPants(s.glbURL);
            } else {
              setPath(s.glbURL);
            }
            setSize(s.size);
          }}
        >
          {s.size}
        </button>
      ))}
      <button
        // onClick={() => addItem(product, sizeOf)}
        // disabled={preSize.productName !== product.name}
        className={styles.addToCartBtn}
      >
        Add to cart
      </button>
    </motion.div>
  );
}
