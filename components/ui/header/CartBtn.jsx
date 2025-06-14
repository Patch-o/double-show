"use client";

import { useOnboarding } from "../../../lib/stores/onboardingStore";
import { useState } from "react";
import styles from './header.module.scss'
import { useCartStore } from "../../../lib/stores/cartStore";

export default function CartBtn() {

  const {cart,toggleCart} = useOnboarding()
  const items = useCartStore(state => state.items);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return <button className={styles.cartBtn}  onClick={toggleCart} >Cart [{totalCount}]</button>;
}
