import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const AntigravityInner = ({
  count = 100,
  speed = 1,
  color = '#4cc9f0',
  particleShape = 'sphere', // 'capsule', 'sphere', 'box', 'tetrahedron'
  particleSize = 0.35,
  particleScale = 1.2
}) => {
  const meshRef = useRef();

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const t = Math.random() * 100;
      const factor = 10 + Math.random() * 50;
      const speedValue = 0.005 + Math.random() / 300;
      const xFactor = -40 + Math.random() * 80;
      const yFactor = -40 + Math.random() * 80;
      const zFactor = -40 + Math.random() * 80;
      temp.push({ t, factor, speed: speedValue, xFactor, yFactor, zFactor, mx: 0, my: 0 });
    }
    return temp;
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    particles.forEach((particle, i) => {
      let { t, factor, speed: speedValue, xFactor, yFactor, zFactor } = particle;
      t = particle.t += speedValue / 2 * speed;
      const a = Math.cos(t) + Math.sin(t * 1) / 10;
      const b = Math.sin(t) + Math.cos(t * 2) / 10;
      const s = Math.cos(t);
      
      particle.mx += (state.mouse.x * 50 - particle.mx) * 0.02;
      particle.my += (state.mouse.y * 50 - particle.my) * 0.02;

      dummy.position.set(
        (particle.mx) * a + xFactor + Math.cos((t / 10) * factor),
        (particle.my) * b + yFactor + Math.sin((t / 10) * factor),
        zFactor + (Math.sin(t) * factor) / 4
      );

      dummy.scale.set(s * particleScale, s * particleScale, s * particleScale);
      dummy.rotation.set(s * 2, s * 2, s * 2);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      {particleShape === 'capsule' && <capsuleGeometry args={[particleSize, 0.8, 4, 8]} />}
      {particleShape === 'sphere' && <sphereGeometry args={[particleSize, 16, 16]} />}
      {particleShape === 'box' && <boxGeometry args={[particleSize, particleSize, particleSize]} />}
      {particleShape === 'tetrahedron' && <tetrahedronGeometry args={[particleSize]} />}
      <meshPhysicalMaterial 
        color={color} 
        transparent 
        opacity={0.4} 
        transmission={0.5} 
        thickness={0.5} 
        roughness={0} 
      />
    </instancedMesh>
  );
};

const Antigravity = (props) => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 60], fov: 40 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <AntigravityInner {...props} />
      </Canvas>
    </div>
  );
};

export default Antigravity;
