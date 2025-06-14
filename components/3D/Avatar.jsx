"use client";

import { useGLTF } from "@react-three/drei";

export default function Avatar(props) {
  const { nodes, materials } = useGLTF("/maleAvatar.glb");
  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Obj_Avatar_Shape001.geometry}
        material={materials["Material.002"]}
        position={[0, 1.1, 0]}
        rotation={[0, -1.571, 0]}
      />
    </group>
  );
}

useGLTF.preload([
  "/maleAvatar.glb",
  "/3D/blackHoodieXS.glb",
  "/3D/blackHoodieS.glb",
  "/3D/blackHoodieM.glb",
  "/3D/blackHoodieL.glb",
  "/3D/blackHoodieXL.glb",
  "/3D/blackHoodieXXL.glb",
  "/3D/blueHoodieS.glb",
  "/3D/blueHoodieM.glb",
  "/3D/blueHoodieL.glb",
]);

