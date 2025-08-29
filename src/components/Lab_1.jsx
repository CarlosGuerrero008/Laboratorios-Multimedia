import { Canvas, useLoader } from "@react-three/fiber";
import React, { useRef, useEffect } from "react";
import { TextureLoader } from "three";

const Lab1 = () => {
  const textura4 = useLoader(TextureLoader, "/assets/textura4.png");
  const textura5 = useLoader(TextureLoader, "/assets/textura5.png");
  const alphaTexture = useLoader(TextureLoader, "/assets/alpha.png");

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
        <meshStandardMaterial color="lightgray" />
      </mesh>

      {/* Figura 1: Cilindro */}
      <mesh position={[-6, 2, 0]} castShadow>
        <cylinderGeometry args={[1, 1, 2, 32]} />
        <meshStandardMaterial 
        map={textura4}
        alphaMap={alphaTexture}
        transparent={true}
        />
      </mesh>

      {/* Figura 2: Dodecaedro */}
      <mesh ref={dodecaRef} position={[-2, 2, 0]} castShadow>
        <dodecahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial map={textura5} />
      </mesh>

      {/* Figura 3: Octaedro */}
      <mesh ref={octaRef} position={[2, 2, 0]} castShadow>
        <octahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial
         map={textura4}
        metalness={1}         // 1 = totalmente metálico
         roughness={0.2}       // más bajo = más brillante
        />
        </mesh>

      {/* Figura 4: Tetraedro con alpha */}
      <mesh position={[6, 2, 0]} castShadow>
        <tetrahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial
          map={textura5}
          alphaMap={alphaTexture}
          transparent={true}
        />
      </mesh>
    </>
  );
};

export default Lab1;
