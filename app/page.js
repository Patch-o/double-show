'use client'
import Scene from "../components/3D/Scene";
import OnBoarding from "../components/ui/avatar/OnBoarding";
import Cart from "../components/ui/cart/Cart";
import Products from "../components/ui/products/Products";
import SizeChange from "../components/ui/products/SizeChange";
import { useState } from "react";

export default function Home() {
  const [showOB, setShowOB] = useState(true);
  return (
    <div>
      <Scene />
      {showOB && <OnBoarding onFinish={() => setShowOB(false)} />}
        <Products />
        <SizeChange />
        <Cart />
    </div>
  );
}
