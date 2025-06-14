"use client";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Scenery } from "./Scenery";
import {
  Environment,
  MeshReflectorMaterial,
  OrbitControls,
  useTexture,
} from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import Avatar from "./Avatar";
import { RepeatWrapping, TextureLoader } from "three";
import { Suspense, useEffect, useRef } from "react";
import HoodieLoader from "./HoodieLoader";
import { useOnboarding } from "../../lib/stores/onboardingStore";
import PantsLoader from "./PantsLoader";
import CameraManager from "./CameraManager";

function FallingGroup({ children, speed = 2 }) {
  const group = useRef();
  const animateGlb = useOnboarding((s) => s.animateGlb);

  // Inicializar posición al montar
  useEffect(() => {
    if (group.current) {
      group.current.position.set(0, 5, 0);
    }
  }, []);

  // En cada frame, bajar la posición Y hasta 0
  useFrame((_, delta) => {
    if (!group.current) return;
    const y = group.current.position.y;
    if (y > 0 && animateGlb) {
      // resta speed * delta, y no puede pasar de 0
      group.current.position.y = Math.max(0, y - speed * delta);
    }
  });

  return <group ref={group}>{children}</group>;
}

function MarbleFloor() {
  const floorTex = useTexture({
    map: "./marble.webp",
    roughnessMap: "./marbleRough.webp",
    normalMap: "./marbleNormal.webp",
  });
  const repetition = 50;

  floorTex.map.repeat.set(repetition, repetition);
  floorTex.normalMap.repeat.set(repetition, repetition);

  floorTex.map.wrapS =
    floorTex.map.wrapT =
    floorTex.normalMap.wrapS =
    floorTex.normalMap.wrapT =
      RepeatWrapping;

  return (
    <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[95, 95]} />
      <MeshReflectorMaterial
        {...floorTex}
        mirror={1}
        blur={[102, 10]}
        resolution={1024}
        mixBlur={2}
        mixStrength={15}
        depthScale={1}
        minDepthThreshold={0.85}
        // color="#5f5858"
        metalness={0.6}
        // roughness={0.5}
      />
    </mesh>
  );
}
function Toroid() {
  const ref = useRef();

  useFrame((s, d) => {
    if (!ref.current) return;

    ref.current.position.y = Math.sin(s.clock.getElapsedTime()) * 0.02 + 2;
    ref.current.rotation.x = Math.sin(s.clock.getElapsedTime()) * 0.05 + 1.63;
    ref.current.rotation.y = Math.cos(s.clock.getElapsedTime()) * 0.05;
  });
  return (
    <mesh
      ref={ref}
      position={[0, 11, 0]}
      rotation={[Math.PI / 2, 0, Math.PI / 2]}
    >
      <torusGeometry args={[0.2, 0.01, 40, 50]} />
      <meshStandardMaterial
        toneMapped={false}
        color={"#fff"}
        emissive={"#fff"}
        emissiveIntensity={1}
        roughness={0}
      />
    </mesh>
  );
}

function Screen() {
  const texture = useLoader(TextureLoader, "./img/doubleScreen-min.png");
  return (
    <group>
      <mesh position={[3.97, 1.5, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[7.25, 2.45]} />
        <meshStandardMaterial
          toneMapped={false}
          color={"#000FFF"}
          emissive={"#000FFF"}
          emissiveIntensity={20}
        />
      </mesh>
      <mesh
        position={[3.95, 1.52, 0]}
        scale={[1, 1.36, 1]}
        rotation={[0, -Math.PI / 2, 0]}
      >
        <planeGeometry args={[7.25, 2.4]} />
        <meshStandardMaterial
          map={texture}
          transparent
          toneMapped={false}
          color={"#6c6a6a"}
          emissive={"#6c6a6a"}
          emissiveIntensity={19}
        />
      </mesh>
    </group>
  );
}

export default function Scene() {
  const glbPath = useOnboarding((s) => s.glbPath);
  return (
    <Canvas
      dpr={[1, 1.5]}
      style={{ height: "100vh", height: "100dvh" }}
      camera={{
        fov: 65,
        near: 0.1,
        far: 50,
        // position: [-2, 1, 0],
      }}
    >
      <fog attach="fog" args={["#17171b", 1, 22]} />
      <Scenery />
      <MarbleFloor />
      <Screen />

      <directionalLight position={[-2, 8, 0]} intensity={5} />
      {/* <rectAreaLight intensity={1.5} rotation={[0,-Math.PI/2,0] } /> */}
      {/* {animateGlb && ( */}
      <FallingGroup>
        <Toroid />
        <Avatar />
        <Suspense fallback={null}>
          <HoodieLoader key={glbPath} />
        </Suspense>
        <Suspense fallback={null}>
          <PantsLoader />
        </Suspense>
      </FallingGroup>
      {/* <OrbitControls
        // maxAzimuthAngle={-Math.PI / 5}
        // minAzimuthAngle={-Math.PI / 1.4}
        minPolarAngle={Math.PI / 2.8}
        maxPolarAngle={Math.PI / 2.1}
        enablePan={false}
        minDistance={0.7}
        maxDistance={4}
        target={[0, 1.2, 0]}
      /> */}
      <CameraManager />
      <Environment
        preset="warehouse"
        // background
        backgroundIntensity={0.15}
        backgroundRotation={[0, Math.PI / 4, 0]}
        environmentIntensity={0.12}
        environmentRotation={[0, Math.PI / 4, 0]}
        blur={0}
      />
      <EffectComposer multisampling={3}>
        <Bloom
          intensity={0.5} // The bloom intensity.
          luminanceThreshold={0.9} // luminance threshold. Raise this value to mask out darker elements in the scene.
          luminanceSmoothing={4} // smoothness of the luminance threshold. Range is [0, 1]
          mipmapBlur={false}
        />
        {/* <TiltShift2
          samples={20}
          outputColorSpace="display-p3-linear"
           blur={.025}
        /> */}
      </EffectComposer>
      {/* <Perf position="top-right" /> */}
    </Canvas>
  );
}
