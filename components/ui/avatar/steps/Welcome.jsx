"use client";
import { useOnboarding } from "../../../../lib/stores/onboardingStore";
import styles from "./steps.module.scss";

export default function Welcome() {
  const next = useOnboarding((s) => s.next);
  return (
    <section className={styles.box}>
      <h1>Welcome to Double Fitting Room</h1>
      <p>
        Since you're new here, let's create your Double Avatar in <br/> just a few
        simple steps. Once you're done, you'll be ready to <br/>dive into your
        immersive journey!
      </p>
      <button className={styles.btn}  onClick={next}>Start experience</button>
    </section>
  );
}
