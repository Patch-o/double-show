"use client";

import { useGLTF } from "@react-three/drei";

export function Scenery(props) {
  const { nodes, materials } = useGLTF("/3D/enviroment2.glb");
  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane.geometry}
        material={nodes.Plane.material}
        position={[3.367, 5.423, 0.013]}
        scale={1.2}
      >
        <meshPhysicalMaterial color={"#000"} roughness={0.2} metalness={0.5} iridescence={12} />
      </mesh>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane001.geometry}
        material={nodes.Plane001.material}
        position={[4.133, 0.413, -0.007]}
      >
        <meshPhysicalMaterial color={"#000"} roughness={0.62} metalness={0.5}  />
      </mesh>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube.geometry}
        material={nodes.Cube.material}
        position={[1.645, 0.184, -0.003]}
      >
        <meshPhysicalMaterial color={"#11223b"} roughness={0.4} metalness={.4} iridescence={1} />
      </mesh>
    </group>
  );
}

useGLTF.preload("/3D/enviroment2.glb");
