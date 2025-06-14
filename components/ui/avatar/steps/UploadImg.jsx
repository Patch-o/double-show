"use client";

import { useOnboarding } from "../../../../lib/stores/onboardingStore";
import styles from "./steps.module.scss";

export default function UploadImg() {
  const { setImage, next } = useOnboarding();

  function handleChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImage(file, url);
    next();
  }

  return (
    <section className={styles.box}>
      <h1>Create your Avatar</h1>
      <p>
        To generate your 3D avatar, please upload a clear full-body <br />
        photo. For the most accurate results, make sure to also
        <br /> enter your exact height and weight.
      </p>
      <div className={styles.photoPlace}> + </div>
      <label className={styles.btn} htmlFor="avatar-upload">
        Upload Image
        <input
          id="avatar-upload"
          type="file"
          accept="image/*"
          onChange={handleChange}
          // style={{ display: "none" }}
        />
      </label>
    </section>
  );
}
