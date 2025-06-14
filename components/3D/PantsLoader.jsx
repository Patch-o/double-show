"use client";

import { useGLTF, useTexture } from "@react-three/drei";
import { useOnboarding } from "../../lib/stores/onboardingStore";
import { useMemo } from "react";
import { MeshStandardMaterial, MeshBasicMaterial } from "three";
import { RepeatWrapping } from "three";


export default function PantsLoader({ black = true }) {
  const { pantsGlb } = useOnboarding();
  const { scene } = useGLTF(pantsGlb, true);

  const [diffuseMap, normalMap, roughnessMap] = useTexture([
    "/textures/BlackDenim.webp",   
    "/textures/BlackDenimNormal.webp",
    "/textures/BlackDenimRough.webp",
  ]);
  const repeatX = 40; // horizontal repetition
  const repeatY = 40; // vertical repetition
  [diffuseMap, normalMap, roughnessMap].forEach((map) => {
    map.wrapS = RepeatWrapping;
    map.wrapT = RepeatWrapping;
    map.repeat.set(repeatX, repeatY);
  });
  const clonedScene = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((child) => {
      if (child.isMesh) {
        const mat = new MeshStandardMaterial({
          color: black ? 0x000000 : 0xffffff,
          map: diffuseMap,
          normalMap: normalMap,
          roughnessMap: roughnessMap,
         
        });
        child.material = mat;
      }
    });
    return copy;
  }, [scene, black, diffuseMap, normalMap, roughnessMap]);

  return pantsGlb ? (
    <primitive
      dispose={null}
      rotation={[0, -Math.PI / 2, 0]}
      object={clonedScene}
    />
  ) : null;
}