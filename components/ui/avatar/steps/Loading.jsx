// steps/Loading.jsx
"use client";
import { useOnboarding } from "../../../../lib/stores/onboardingStore";
import {motion} from 'motion/react'
import styles from './steps.module.scss'

export default function Loading() {
  const next = useOnboarding((s) => s.next);

  // useEffect(() => {
  //   const timer = setTimeout(next, 22800);  // “fake” API call
  //   return () => clearTimeout(timer);
  // }, [next]);

  return (
    <section className={styles.box}>
      <h1>Great! almost there</h1>
      <div className={styles.loadingTrack}>
        <motion.div
          className={styles.loadingProgress}
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{
            duration: 2,         // tiempo total de la animación
            ease: 'easeOut',     // curva de aceleración
          }}
          onAnimationComplete={next}
        />
      </div>
    </section>
  );
}
