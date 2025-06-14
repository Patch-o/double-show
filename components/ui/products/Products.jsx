"use client";

import { useOnboarding } from "../../../lib/stores/onboardingStore";
import { easeInOut, motion } from "motion/react";
import { productList } from "../../../lib/products/productList";
import styles from "./products.module.scss";
import Image from "next/image";
import { useCartStore } from "../../../lib/stores/cartStore";
import { useState } from "react";

const productVariants = {
  closed: { opacity: 0, scaleX: 0, originX: 0 },
  open: { opacity: 1, scaleX: 1, originX: 0 },
};

export default function Products() {
  const [upper, setUpper] = useState(true);
  const [sizeOf, setSize] = useState("");

  const {
    toggleMenu,
    products,
    toggleProducts,
    setPath,
    setPants,
    setRender,
    toggleSize,
    setAnimate,
    upperCloth,
    setUpperCloth,
  } = useOnboarding();

  const addItem = useCartStore((state) => state.addItem);

  const upperProducts = productList.flatMap((group) => group.upperbody);
  const lowerProducts = productList.flatMap((group) => group.lowerBody);

  
  const renderCard = (product) => (
    <div className={styles.productCard} key={product.id}>
      <div className={styles.productInfo}>
        <h3 className={styles.productName}>{product.name}</h3>
        <p className={styles.productPrice}>€{product.price.toFixed(2)}</p>
      </div>
      <div className={styles.productImage}>
        <Image
          src={product.img}
          alt={product.name}
          height={200}
          width={200}
          unoptimized
          className={styles.cardImg}
        />
      </div>
      <div className={styles.sizes}>
        Sizes:
        {product.glb.map((s) => (
          <button
            key={s.size}
            // className={styles.sizeActive}
            onClick={() => setSize(s.size)}
          >
            {s.size}
          </button>
        ))}
      </div>
      <div className={styles.actions}>
        <button
          // className={styles.tryOnBtn}
          onClick={() => {
            toggleProducts();
            toggleMenu();
            toggleSize();
            setAnimate();
            setRender(product.glb);
            if (upper) {
              setPath(product.glb[2].glbURL);
              if (!upperCloth){
                setUpperCloth()
              }
            } else {
              setPants(product.glb[0].glbURL);
                if (upperCloth){
                setUpperCloth()
              }
            }
          }}
          // disabled={preSize.productName !== product.name}
        >
          3D-Try on
        </button>
        {/* <button
          onClick={() => addItem(product, sizeOf)}
          // disabled={preSize.productName !== product.name}
          className={styles.addToCartBtn}
        >
          Add to cart
        </button> */}
      </div>
    </div>
  );

  return (
    <motion.div
      initial="closed"
      animate={products ? "open" : "closed"}
      transition={{ ease: "easeInOut", duration: 0.6 }}
      variants={productVariants}
      className={styles.prodContainer}
    >
      <motion.div className={styles.productWrap}>
        <motion.div className={styles.productHeader}>
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-around",
            }}
          >
            <button
              onClick={() => setUpper(true)}
              style={
                upper ? { fontWeight: "bolder" } : { fontWeight: "initial" }
              }
            >
              Hoodies & Tees
            </button>
            {/* <span>/</span> */}
            <button
              onClick={() => setUpper(false)}
              style={
                !upper ? { fontWeight: "bolder" } : { fontWeight: "initial" }
              }
            >
              Pants
            </button>
          </div>
        </motion.div>
        <motion.div className={styles.productList}>
          {upper
            ? upperProducts.map((product) => renderCard(product))
            : lowerProducts.map((product) => renderCard(product))}
        </motion.div>
      </motion.div>

      {/* <motion.div className={styles.productWrap}>
        <motion.div className={styles.productHeader}>Lower Body</motion.div>
        <motion.div className={styles.productList}>
          {lowerProducts.map((product) => renderCard(product))}
        </motion.div>
      </motion.div> */}
    </motion.div>
  );
}
