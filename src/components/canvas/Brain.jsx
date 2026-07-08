import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* ═══════════════════════════════════════════
   Brain Fold Displacement
   Maps spherical coordinates (theta, phi) to
   a displacement value that creates gyri/sulci
   ═══════════════════════════════════════════ */

function brainFold(theta, phi) {
  let d = 0;
  // Primary large folds
  d += Math.sin(theta * 7) * Math.cos(phi * 5) * 0.06;
  d += Math.sin(theta * 11 + phi * 7) * 0.04;
  // Secondary medium folds
  d += Math.cos(theta * 14) * Math.sin(phi * 9) * 0.05;
  d += Math.sin((theta + phi) * 22) * 0.03;
  // Tertiary fine detail
  d += Math.cos(theta * 3) * Math.sin(phi * 4) * 0.08;
  d += Math.sin(theta * 18 - phi * 12) * 0.025;
  // Lateral sulcus emphasis
  d += Math.sin(theta * 5) * Math.cos(phi * 8) * 0.05;
  return d;
}

/* ═══════════════════════════════════════════
   Hemisphere Geometry
   Creates one half of the brain with vertex
   displacement for the folded cortex look
   ═══════════════════════════════════════════ */

function createHemisphereGeometry(radius, detail, side, cutOffset = 0.08) {
  // side: 1 = right hemisphere, -1 = left hemisphere
  const geo = new THREE.SphereGeometry(radius, detail, detail);
  const positions = geo.attributes.position;
  const array = positions.array;

  // Displace vertices in-place
  for (let i = 0; i < positions.count; i++) {
    const i3 = i * 3;
    const x = array[i3];
    const y = array[i3 + 1];
    const z = array[i3 + 2];

    const theta = Math.acos(Math.max(-1, Math.min(1, y / radius)));
    const phi = Math.atan2(z, x);

    const displacement = brainFold(theta, phi);
    const newR = radius + displacement;

    array[i3] = (x / radius) * newR;
    array[i3 + 1] = (y / radius) * newR;
    array[i3 + 2] = (z / radius) * newR;
  }

  // Build hemisphere from displaced positions
  const verts = [];
  const uvs = [];
  const normals = [];
  const indices = [];
  const vertMap = new Map();

  function addVertex(px, py, pz, nu, nv, nx, ny, nz) {
    const key = `${px.toFixed(4)},${py.toFixed(4)},${pz.toFixed(4)}`;
    if (vertMap.has(key)) return vertMap.get(key);
    const idx = verts.length / 3;
    verts.push(px, py, pz);
    uvs.push(nu, nv);
    normals.push(nx, ny, nz);
    vertMap.set(key, idx);
    return idx;
  }

  const idxAttr = geo.index;
  const uvAttr = geo.attributes.uv;

  for (let i = 0; i < idxAttr.count; i += 3) {
    const ia = idxAttr.getX(i);
    const ib = idxAttr.getX(i + 1);
    const ic = idxAttr.getX(i + 2);

    const ax = array[ia * 3];
    const ay = array[ia * 3 + 1];
    const az = array[ia * 3 + 2];
    const bx = array[ib * 3];
    const by = array[ib * 3 + 1];
    const bz = array[ib * 3 + 2];
    const cx = array[ic * 3];
    const cy = array[ic * 3 + 1];
    const cz = array[ic * 3 + 2];

    // Skip triangles that cross the midline
    if (side * ax < -cutOffset || side * bx < -cutOffset || side * cx < -cutOffset) continue;

    const ua = uvAttr.getX(ia), va = uvAttr.getY(ia);
    const ub = uvAttr.getX(ib), vb = uvAttr.getY(ib);
    const uc = uvAttr.getX(ic), vc = uvAttr.getY(ic);

    // Normals from displaced position
    const na = new THREE.Vector3(ax, ay, az).normalize();
    const nb = new THREE.Vector3(bx, by, bz).normalize();
    const nc = new THREE.Vector3(cx, cy, cz).normalize();

    const ia2 = addVertex(ax, ay, az, ua, va, na.x, na.y, na.z);
    const ib2 = addVertex(bx, by, bz, ub, vb, nb.x, nb.y, nb.z);
    const ic2 = addVertex(cx, cy, cz, uc, vc, nc.x, nc.y, nc.z);

    indices.push(ia2, ib2, ic2);
  }

  const outGeo = new THREE.BufferGeometry();
  outGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  outGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  outGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  outGeo.setIndex(indices);
  outGeo.computeVertexNormals();

  return outGeo;
}

/* ═══════════════════════════════════════════
   Inner Glow Hemisphere (smooth, no folds)
   ═══════════════════════════════════════════ */

function createGlowHemisphere(radius, detail, side, cutOffset = 0.1) {
  const geo = new THREE.SphereGeometry(radius, detail, detail);
  const positions = geo.attributes.position;
  const idxAttr = geo.index;
  const uvAttr = geo.attributes.uv;

  const verts = [];
  const uvs = [];
  const normals = [];
  const indices = [];
  const vertMap = new Map();

  function addVertex(px, py, pz, nu, nv, nx, ny, nz) {
    const key = `${px.toFixed(4)},${py.toFixed(4)},${pz.toFixed(4)}`;
    if (vertMap.has(key)) return vertMap.get(key);
    const idx = verts.length / 3;
    verts.push(px, py, pz);
    uvs.push(nu, nv);
    normals.push(nx, ny, nz);
    vertMap.set(key, idx);
    return idx;
  }

  for (let i = 0; i < idxAttr.count; i += 3) {
    const ia = idxAttr.getX(i);
    const ib = idxAttr.getX(i + 1);
    const ic = idxAttr.getX(i + 2);

    const ax = positions.getX(ia), ay = positions.getY(ia), az = positions.getZ(ia);
    const bx = positions.getX(ib), by = positions.getY(ib), bz = positions.getZ(ib);
    const cx = positions.getX(ic), cy = positions.getY(ic), cz = positions.getZ(ic);

    if (side * ax < -cutOffset || side * bx < -cutOffset || side * cx < -cutOffset) continue;

    const na = new THREE.Vector3(ax, ay, az).normalize();
    const nb = new THREE.Vector3(bx, by, bz).normalize();
    const nc = new THREE.Vector3(cx, cy, cz).normalize();

    const ua = uvAttr.getX(ia), va = uvAttr.getY(ia);
    const ub = uvAttr.getX(ib), vb = uvAttr.getY(ib);
    const uc = uvAttr.getX(ic), vc = uvAttr.getY(ic);

    const ia2 = addVertex(ax, ay, az, ua, va, na.x, na.y, na.z);
    const ib2 = addVertex(bx, by, bz, ub, vb, nb.x, nb.y, nb.z);
    const ic2 = addVertex(cx, cy, cz, uc, vc, nc.x, nc.y, nc.z);

    indices.push(ia2, ib2, ic2);
  }

  const outGeo = new THREE.BufferGeometry();
  outGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  outGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  outGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  outGeo.setIndex(indices);
  outGeo.computeVertexNormals();

  return outGeo;
}

/* ═══════════════════════════════════════════
   Hemisphere Mesh
   Renders one side of the brain with material
   ═══════════════════════════════════════════ */

function Hemisphere({ side, geometry, glowGeometry, color = '#14B8A6', emissiveColor = '#0D9488' }) {
  const meshRef = useRef();
  const wireRef = useRef();
  const glowRef = useRef();

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const t = clock.getElapsedTime();
      // Subtle emissive pulse
      const pulse = 0.6 + Math.sin(t * 0.3 + side) * 0.15;
      meshRef.current.material.emissiveIntensity = pulse;
      wireRef.current.material.opacity = 0.15 + Math.sin(t * 0.5 + side * 0.7) * 0.05;
      glowRef.current.material.opacity = 0.2 + Math.sin(t * 0.4 + side * 1.2) * 0.08;
    }
  });

  const offsetX = side * 0.12;

  return (
    <group position={[offsetX, 0, 0]}>
      {/* Outer shell - folded brain surface */}
      <mesh ref={meshRef} geometry={geometry}>
        <meshPhysicalMaterial
          color={color}
          emissive={emissiveColor}
          emissiveIntensity={0.6}
          metalness={0.3}
          roughness={0.4}
          transparent
          opacity={0.85}
          wireframe={false}
          side={THREE.DoubleSide}
          envMapIntensity={0.5}
          clearcoat={0.1}
          clearcoatRoughness={0.6}
        />
      </mesh>

      {/* Wireframe overlay - neural network aesthetic */}
      <mesh ref={wireRef} geometry={geometry} scale={1.005}>
        <meshBasicMaterial
          color={emissiveColor}
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* Inner glow core */}
      <mesh ref={glowRef} geometry={glowGeometry} scale={0.85}>
        <meshBasicMaterial
          color={emissiveColor}
          transparent
          opacity={0.25}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

/* ═══════════════════════════════════════════
   Brain Particles
   Orbiting particle system around the brain
   ═══════════════════════════════════════════ */

function BrainParticles({ count = 200, mousePosition }) {
  const pointsRef = useRef();
  const initialPositions = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const radius = 2.2 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const c = new THREE.Color().setHSL(0.55 + Math.random() * 0.15, 0.7, 0.4 + Math.random() * 0.3);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      const time = clock.getElapsedTime();
      const geometry = pointsRef.current.geometry;
      const posAttr = geometry.attributes.position;
      const array = posAttr.array;

      if (!initialPositions.current) {
        initialPositions.current = new Float32Array(array);
      }

      const init = initialPositions.current;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const speed = 0.15 + (i % 7) * 0.03;
        const orbitAngle = time * speed * 0.3;

        // Orbit around Y axis with slight bobbing
        const x = init[i3] * Math.cos(orbitAngle) - init[i3 + 2] * Math.sin(orbitAngle);
        const z = init[i3] * Math.sin(orbitAngle) + init[i3 + 2] * Math.cos(orbitAngle);
        const y = init[i3 + 1] + Math.sin(time * speed + i) * 0.1;

        array[i3] = x + Math.sin(time * speed * 0.5 + i * 0.3) * 0.08;
        array[i3 + 1] = y;
        array[i3 + 2] = z + Math.cos(time * speed * 0.5 + i * 0.3) * 0.08;
      }

      posAttr.needsUpdate = true;
    }
  });

  // Mouse-driven rotation
  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x += (mousePosition.y * 0.008 - pointsRef.current.rotation.x) * 0.01;
      pointsRef.current.rotation.y += (mousePosition.x * 0.008 - pointsRef.current.rotation.y) * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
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
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        vertexColors
        transparent
        opacity={0.5}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

/* ═══════════════════════════════════════════
   Main Brain Component
   ═══════════════════════════════════════════ */

export default function Brain({ mousePosition = { x: 0, y: 0 } }) {
  const groupRef = useRef();
  const hemisphereData = useMemo(() => {
    const detail = 48;
    const radius = 1.4;

    return {
      leftGeo: createHemisphereGeometry(radius, detail, -1),
      rightGeo: createHemisphereGeometry(radius, detail, 1),
      leftGlow: createGlowHemisphere(radius * 0.7, 32, -1),
      rightGlow: createGlowHemisphere(radius * 0.7, 32, 1),
    };
  }, []);

  // Auto-rotation + mouse follow + floating for the whole brain
  useFrame(({ clock }) => {
    if (groupRef.current) {
      const time = clock.getElapsedTime();
      // Auto slow rotation
      groupRef.current.rotation.y = Math.sin(time * 0.12) * 0.3 + time * 0.08;
      groupRef.current.rotation.x = Math.sin(time * 0.08) * 0.1;
      // Mouse influence
      groupRef.current.rotation.x += (mousePosition.y * 0.15 - groupRef.current.rotation.x) * 0.008;
      groupRef.current.rotation.y += (mousePosition.x * 0.15 - groupRef.current.rotation.y) * 0.008;
      // Floating animation
      groupRef.current.position.y = Math.sin(time * 0.5) * 0.08;
      groupRef.current.position.x = Math.sin(time * 0.35 + 1) * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
        {/* Brainstem */}
        <mesh position={[0, -1.1, 0]}>
          <cylinderGeometry args={[0.15, 0.25, 0.4, 12]} />
          <meshPhysicalMaterial
            color="#0D9488"
            emissive="#0D9488"
            emissiveIntensity={0.3}
            transparent
            opacity={0.5}
            roughness={0.7}
          />
        </mesh>

        {/* Hemispheres */}
        <Hemisphere
          side={-1}
          geometry={hemisphereData.leftGeo}
          glowGeometry={hemisphereData.leftGlow}
          color="#14B8A6"
          emissiveColor="#0D9488"
        />
        <Hemisphere
          side={1}
          geometry={hemisphereData.rightGeo}
          glowGeometry={hemisphereData.rightGlow}
          color="#3B82F6"
          emissiveColor="#2563EB"
        />

        {/* Corpus callosum connecting glow */}
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[0.2, 0.15, 0.6]} />
          <meshBasicMaterial
            color="#14B8A6"
            transparent
            opacity={0.15}
          />
        </mesh>

        {/* Orbiting particles */}
        <BrainParticles mousePosition={mousePosition} />
      </group>
  );
}
