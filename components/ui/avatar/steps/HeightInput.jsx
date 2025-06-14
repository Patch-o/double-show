// steps/HeightInput.jsx
"use client";
import { useState } from "react";
import { useOnboarding } from "../../../../lib/stores/onboardingStore";
import styles from "./steps.module.scss";

export default function HeightInput() {
  const { setHeight, next, back } = useOnboarding();
  const [val, setVal] = useState("");
  const [wei, setWei] = useState("");

  const handleNext = () => {
    if (val) {
      setHeight(val);
      setWei(wei)
      next();
    }
  };

  return (
    <section className={styles.box}>
      <h1>Great! Almost there</h1>
      <p>
        To give you the best experience, we’ll need your exact
        <br /> height and weight—just as they are right now.
      </p>
      <div className={styles.inputContainer}>
        <label className={styles.inputWrapper}>
          <span className={styles.inputTag}>H</span>
          <input
            type="number"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            placeholder="Enter your height(cm)"
            className={styles.numberInput}
          />
        </label>
        <label className={styles.inputWrapper}>
          <span className={styles.inputTag}>W</span>
          <input
            type="number"
            value={wei}
            onChange={(e) => setWei(e.target.value)}
            placeholder="Enter your weight(kg)"
            className={styles.numberInput}
          />
        </label>
      </div>
      <div className="mt-4 flex gap-3">
        <button className={styles.btn} onClick={back}>
          Back
        </button>
        <button className={styles.btn} onClick={handleNext} disabled={!val}>
          Start Experience
        </button>
      </div>
    </section>
  );
}
