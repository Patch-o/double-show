"use client";

import { useOnboarding } from "../../../lib/stores/onboardingStore";
import { useState } from "react";
import styles from "./menu.module.scss";
import { motion } from "motion/react";

const navVariants = {
  closed: { opacity: 0, scaleY: 0, originY: 0 }, // originY p/que pliegue desde arriba
  open: { opacity: 1, scaleY: 1, originY: 0 },
  transition: { duration: 0.5, ease: "easeInOut" },
};

export default function Menu() {
  const [on, setOn] = useState(false);
  const toggle = () => setOn((prev) => !prev);
  const { menuOn, toggleMenu, toggleProducts, toggleSize } = useOnboarding();

  return (
    <div>
      <button
        onClick={() => {
          toggleMenu();
          toggle();
        }}
        className={styles.menu}
      >
        Menu
      </button>
      <motion.div
        initial="closed"
        animate={menuOn ? "open" : "closed"}
        variants={navVariants}
        className={styles.menuNav}
      >
        <button>Avatar</button>
        <button onClick={() => {toggleProducts(); toggleMenu()}} aria-controls="Shop">
          Shop
        </button>
      </motion.div>
    </div>
  );
}
