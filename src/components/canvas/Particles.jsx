import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Particles({ count = 200, mousePosition = { x: 0, y: 0 } }) {
  const meshRef = useRef();
  const initialPositions = useRef();

  const { positions, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const radius = 2 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const color = new THREE.Color().setHSL(0.55 + Math.random() * 0.1, 0.5, 0.4 + Math.random() * 0.3);
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;

      siz[i] = 0.01 + Math.random() * 0.02;
    }

    return { positions: pos, colors: col, sizes: siz };
  }, [count]);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const time = clock.getElapsedTime();
      const geometry = meshRef.current.geometry;
      const posAttr = geometry.attributes.position;
      const array = posAttr.array;

      // Store initial positions on first frame
      if (!initialPositions.current) {
        initialPositions.current = new Float32Array(array);
      }

      const init = initialPositions.current;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const speed = 0.1 + (i % 5) * 0.05;

        array[i3] = init[i3] + Math.sin(time * speed + i) * 0.15;
        array[i3 + 1] = init[i3 + 1] + Math.cos(time * speed * 0.7 + i * 1.3) * 0.15;
        array[i3 + 2] = init[i3 + 2] + Math.sin(time * speed * 0.5 + i * 0.7) * 0.15;
      }

      posAttr.needsUpdate = true;
    }
  });

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += (mousePosition.y * 0.005 - meshRef.current.rotation.x) * 0.01;
      meshRef.current.rotation.y += (mousePosition.x * 0.005 - meshRef.current.rotation.y) * 0.01;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        vertexColors
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
