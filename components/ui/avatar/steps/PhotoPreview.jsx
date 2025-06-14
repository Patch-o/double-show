// steps/PhotoPreview.jsx
"use client";
import { useOnboarding } from "../../../../lib/stores/onboardingStore";
import Image from "next/image";
import styles from './steps.module.scss'

export default function PhotoPreview() {
  const { imageUrl, next, back } = useOnboarding();

  return (
    <section className={styles.box}>
      <Image src={imageUrl} alt="preview" width={400} height={300}  className={styles.imgPreview} />
      <div className="mt-4 flex gap-3">
        <button className={styles.btn} onClick={back}>Reupload</button>
        <button className={styles.btn} onClick={next}>Continue</button>
      </div>
    </section>
  );
}
