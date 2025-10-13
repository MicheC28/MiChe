import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState } from "react";
import * as THREE from "three"; // Add this import for type
import {OrbitControls, Outlines} from '@react-three/drei';

type CubeProps = {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  // ref: React.RefObject<THREE.Mesh>;
};

function Cube({ position, size, color }: CubeProps) {
  
  return (
    <mesh position={position}>
        
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
      <Outlines
              screenspace // Optional: Render outlines in screen space (consistent thickness regardless of distance)
              color="white" // Color of the outline
              thickness={0.1} // Thickness of the outline
              transparent // Optional: Make the outline transparent
              opacity={1} // Opacity of the outline
        />
    </mesh>
  );
}

export function TPiece(){
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isHeld, setIsHeld] = useState(false);
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    
    const speed = isHeld ? 0 : 1;
    if(ref.current){
        ref.current.rotation.y += delta * speed;
        ref.current.position.z = 1.5;
    }
    
  });

  return (
    <group ref={ref} onPointerEnter={
      (event) =>
      (event.stopPropagation(), setIsHovered(true))
    } 
    onPointerLeave={() => setIsHovered(false)}
    onClick={() => setIsClicked(!isClicked)}
    onPointerDown={() =>setIsHeld(true)}
    onPointerUp={() => setIsHeld(false)}
    >
      <Cube position={[1.1, 0, 0]} size={[1, 1, 1]} color="#fc03e8" />
      <Cube position={[-1.1, 0, 0]} size={[1, 1, 1]} color="#fc03e8" />
      <Cube position={[0, 0, 0]} size={[1, 1, 1]} color="#fc03e8" />
      <Cube position={[0, 1.1, 0]} size={[1, 1, 1]} color="#fc03e8" />
    </group>
  );
}
