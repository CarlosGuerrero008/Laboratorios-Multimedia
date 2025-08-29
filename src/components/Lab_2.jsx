import { Canvas, useLoader } from "@react-three/fiber";
import React, { useRef, useEffect } from "react";
import { TextureLoader } from "three";

const Lab2 = () => {
  const Blancas = useLoader(TextureLoader, "/assets/Blancas.png");
  const Negras = useLoader(TextureLoader, "/assets/Negras.jpg");
  const alphaTexture = useLoader(TextureLoader, "/assets/alpha.png");
  const tablero = useLoader(TextureLoader, "/assets/tablero.jpg");

  const dodecaRef = useRef();
  const octaRef = useRef();

  useEffect(() => {
    let animationFrameId;

    const animate = () => {
      if (dodecaRef.current) {
        dodecaRef.current.rotation.x += 0.02;
        dodecaRef.current.rotation.y += 0.01;
      }
      if (octaRef.current) {
        octaRef.current.rotation.y += 0.01;
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <>
      {/* Iluminación */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />

      {/* Suelo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial map={tablero} />
      </mesh>

      {/* Piezas Blancas */}
      <mesh position={[-7, 1, 1]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Blancas} />
      </mesh>

      <mesh position={[-7, 1, 3]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Blancas} />
      </mesh>

      <mesh position={[-7, 1, 5]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Blancas} />
      </mesh>

      <mesh position={[-7, 1, 7]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Blancas} />
      </mesh>

      <mesh position={[-7, 1, -1]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Blancas} />
      </mesh>

      <mesh position={[-7, 1, -3]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Blancas} />
      </mesh>

      <mesh position={[-7, 1, -5]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Blancas} />
      </mesh>

      <mesh position={[-7, 1, -7]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Blancas} />
      </mesh>

      {/* Piezas Negras */}
      <mesh position={[7, 1, 1]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Negras} />
      </mesh>

      <mesh position={[7, 1, 3]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Negras} />
      </mesh>

      <mesh position={[7, 1, 5]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Negras} />
      </mesh>

      <mesh position={[7, 1, 7]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Negras} />
      </mesh>

      <mesh position={[7, 1, -1]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Negras} />
      </mesh>

      <mesh position={[7, 1, -3]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Negras} />
      </mesh>

      <mesh position={[7, 1, -5]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Negras} />
      </mesh>

      <mesh position={[7, 1, -7]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial map={Negras} />
      </mesh>
    </>
  );
};

export default Lab2;
