'use client'

import { useGLTF } from "@react-three/drei"
import { useOnboarding } from "../../lib/stores/onboardingStore"
import { useMemo } from "react";


export default function HoodieLoader() {
    const { glbPath } = useOnboarding();
  
    const { scene } = useGLTF(glbPath, true);
  
    // const clonedScene = useMemo(() => scene.clone(true), [scene]);

    const roughness =0
 const clonedScene = useMemo(() => {
    // clona toda la escena
    const copy = scene.clone(true);
    // recorre cada nodo, busca meshes y les clona/ajusta el material
    copy.traverse((child) => {
      if (child.isMesh && child.material) {
        // clonar el material para no mutar el original
        const mat = child.material.clone();
        // si el material es estándar o físico
        if ("roughness" in mat) {
          mat.roughness = 1;
        }
        child.material = mat;
      }
    });
    return copy;
  }, [scene, roughness]);


    return glbPath !== ""
      ? <primitive dispose={null} rotation={[0, -Math.PI/2, 0]} object={clonedScene} />
      : null;
  }





