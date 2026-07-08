import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Neuron({ position, color = '#14B8A6' }) {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime();
      meshRef.current.position.y = position[1] + Math.sin(t * 0.5 + position[0]) * 0.1;
      meshRef.current.material.opacity = 0.4 + Math.sin(t * 0.8 + position[0]) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.04, 16, 16]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}

function Connection({ start, end, color = '#14B8A6' }) {
  const lineRef = useRef();

  useFrame(({ clock }) => {
    if (lineRef.current) {
      const t = clock.getElapsedTime();
      const opacity = 0.1 + Math.sin(t * 0.3 + start[0] + end[1]) * 0.08;
      lineRef.current.material.opacity = Math.max(0, opacity);
    }
  });

  const points = useMemo(() => {
    const mid = [
      (start[0] + end[0]) / 2,
      (start[1] + end[1]) / 2,
      (start[2] + end[2]) / 2,
    ];
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...start),
      new THREE.Vector3(mid[0], mid[1] + 0.3, mid[2]),
      new THREE.Vector3(...end)
    );
    return curve.getPoints(20);
  }, [start, end]);

  return (
    <line ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length}
          array={new Float32Array(points.flatMap((p) => [p.x, p.y, p.z]))}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color={color} transparent opacity={0.08} />
    </line>
  );
}

export default function NeuralNetwork({ mousePosition = { x: 0, y: 0 } }) {
  const groupRef = useRef();

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.x += (mousePosition.y * 0.02 - groupRef.current.rotation.x) * 0.02;
      groupRef.current.rotation.y += (mousePosition.x * 0.02 - groupRef.current.rotation.y) * 0.02;
    }
  });

  const neurons = useMemo(() => {
    const layers = [4, 6, 8, 6, 4];
    const spacing = 0.8;
    const allNeurons = [];
    const allConnections = [];

    layers.forEach((count, layerIdx) => {
      const x = (layerIdx - (layers.length - 1) / 2) * spacing;
      for (let i = 0; i < count; i++) {
        const y = (i - (count - 1) / 2) * 0.35;
        const z = Math.sin(x * 0.5) * 0.2;
        allNeurons.push({ position: [x, y, z] });

        // Connect to next layer
        if (layerIdx < layers.length - 1) {
          const nextCount = layers[layerIdx + 1];
          for (let j = 0; j < nextCount; j++) {
            const nx = (layerIdx + 1 - (layers.length - 1) / 2) * spacing;
            const ny = (j - (nextCount - 1) / 2) * 0.35;
            const nz = Math.sin(nx * 0.5) * 0.2;
            allConnections.push({
              start: [x, y, z],
              end: [nx, ny, nz],
            });
          }
        }
      }
    });

    // Only render a subset of connections for performance
    const sampledConnections = allConnections.filter(() => Math.random() > 0.6);

    return { neurons: allNeurons, connections: sampledConnections };
  }, []);

  return (
    <group ref={groupRef}>
      {neurons.neurons.map((n, i) => (
        <Neuron
          key={`n-${i}`}
          position={n.position}
          color={i % 2 === 0 ? '#14B8A6' : '#3B82F6'}
        />
      ))}
      {neurons.connections.map((c, i) => (
        <Connection
          key={`c-${i}`}
          start={c.start}
          end={c.end}
        />
      ))}
    </group>
  );
}
