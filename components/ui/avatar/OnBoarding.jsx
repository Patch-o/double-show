"use client";

import { lazy, Suspense, useEffect } from "react";
import styles from "./onboarding.module.scss";
import { useOnboarding } from "../../../lib/stores/onboardingStore";
import { AnimatePresence, motion } from "motion/react";

import Welcome from './steps/Welcome'
import UploadImg from './steps/UploadImg'
import PhotoPreview from './steps/PhotoPreview'
import HeightInput from './steps/HeightInput'
import Loading from './steps/Loading'

const steps = [Welcome, UploadImg, PhotoPreview, HeightInput, Loading]

export default function OnBoarding({ onFinish }) {
  const { step, toggleProducts } = useOnboarding();
  const Step = steps[step];
  
  useEffect(() => {
    if (step === steps.length) onFinish?.();
    return () =>{
      if (step === steps.length) {
           toggleProducts();
      }
    }
  }, [step, onFinish,toggleProducts]);

  return (
      <div className={styles.container}>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
          >
            <Suspense fallback={null}>
              <Step />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </div>
  );
}
