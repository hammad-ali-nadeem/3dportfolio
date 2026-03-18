import { Environment, Float, OrbitControls, useGLTF, useTexture } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

const Model = ({ model }) => {
  const isGLB = model.modelPath.endsWith('.glb');
  const scene = isGLB ? useGLTF(model.modelPath) : null;
  const texture = isGLB ? null : useTexture(model.modelPath);

  useEffect(() => {
    if (isGLB && model.name === "Interactive Developer") {
      scene.scene.traverse((child) => {
        if (child.isMesh) {
          if (child.name === "Object_5") {
            child.material = new THREE.MeshStandardMaterial({ color: "white" });
          }
        }
      });
    }
    if (isGLB && model.name === "Next js Developer") {
      scene.scene.traverse((child) => {
        if (child.isMesh) {
          child.material = new THREE.MeshStandardMaterial({ color: "white" });
        }
      });
    }
  }, [scene, isGLB, model.name]);

  return (
    <Float speed={5.5} rotationIntensity={0.5} floatIntensity={0.9}>
      <group scale={model.scale} rotation={model.rotation}>
        {isGLB ? (
          <primitive object={scene.scene} />
        ) : (
          texture && (
            <mesh>
              <planeGeometry args={[7, 7]} />
              <meshStandardMaterial map={texture} transparent />
            </mesh>
          )
        )}
      </group>
    </Float>
  );
};

const TechIconCardExperience = ({ model }) => {
  return (
    <Canvas>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <spotLight
        position={[10, 15, 10]}
        angle={0.3}
        penumbra={1}
        intensity={2}
      />
      <Environment preset="city" />

      <Model model={model} />

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
};

export default TechIconCardExperience;
