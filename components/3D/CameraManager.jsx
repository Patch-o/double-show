import { useOnboarding } from "../../lib/stores/onboardingStore";
import { CameraControls,} from "@react-three/drei";
import { animate } from "motion";
import { useEffect, useRef } from "react";

export default function CameraManager() {
  const cameraRef = useRef();
  const { animateGlb, products, sizesToRender, upperCloth } = useOnboarding();
  console.log('upper',upperCloth);
  
  useEffect(() => {
    cameraRef.current.setLookAt(-4, 1.4, 0, 0, 1.2, 0, true);
    if (animateGlb) {
      cameraRef.current.smoothTime = 1.5;
      cameraRef.current.setLookAt(-2, 1.4, 0, 0, 1.2, 0, true);
    }
    if (products) {
      cameraRef.current.smoothTime = 1;
      cameraRef.current.setLookAt(-4, 1.2, -5, 8, 1.4, -4, true);
    }
    if (animateGlb && !upperCloth) {
      cameraRef.current.smoothTime = 1;
      cameraRef.current.setLookAt(-2, 1, 0, 0, 0.5, 0, true);
    }
  }, [animateGlb, products, upperCloth]);

  return <CameraControls ref={cameraRef} minDistance={0.7} maxDistance={7} 
       minPolarAngle={Math.PI / 2.8}
        maxPolarAngle={Math.PI / 2.1}
  />;
}
