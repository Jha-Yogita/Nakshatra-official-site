import React, { useRef, useMemo, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Bloom, EffectComposer, Noise, Vignette } from '@react-three/postprocessing';

// --- THE ORIGINAL AESTHETIC ---
function createCinematicTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 2048; canvas.height = 2048;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, canvas.width, canvas.height);

  const physics = [
    'Gμν + Λgμν = 8πG/c⁴ Tμν',
    'ds² = -(1-2M/r)dt² + (1-2M/r)⁻¹dr²',
    'NAKSHATRA_COORD_77.09',
    'EVENT_HORIZON_REACHED',
    '01101110 01100001 01101011'
  ];

  for (let i = 0; i < 150; i++) {
    const text = physics[i % physics.length];
    ctx.font = 'italic 22px serif'; 
    ctx.fillStyle = i % 10 === 0 ? '#55aaff' : '#ffffff';
    ctx.globalAlpha = Math.random() * 0.4;
    ctx.fillText(text, Math.random() * canvas.width, i * 14);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 15); 
  return texture;
}

function CinematicTunnel({ speedFactor }) {
  const meshRef = useRef();
  const texture = useMemo(() => createCinematicTexture(), []);
  
  // Back to your original curved path
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.2, 0.1, -4),
    new THREE.Vector3(-0.1, -0.1, -8),
    new THREE.Vector3(0, 0, -25),
  ]), []);

  useFrame((state, delta) => {
    texture.offset.y -= delta * 0.8 * speedFactor;
    meshRef.current.rotation.z += delta * 0.02;
  });

  return (
    <mesh ref={meshRef}>
      <tubeGeometry args={[curve, 100, 2, 64, false]} />
      <meshStandardMaterial 
        map={texture} 
        side={THREE.BackSide} 
        transparent 
        blending={THREE.AdditiveBlending}
        emissive="#ffffff"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

function TunnelScene({ onComplete }) {
  const { camera } = useThree();
  const singularityRef = useRef();
  const [isEngulfing, setIsEngulfing] = useState(false);
  const [intensity, setIntensity] = useState(0);

  useFrame((state, delta) => {
    const depth = Math.abs(camera.position.z);

    if (!isEngulfing) {
      // Normal fall speed
      camera.position.z -= 3.5 * delta;
      if (depth > 18) setIsEngulfing(true);
    } else {
      // THE ENGULFMENT TRANSITION
      const newIntensity = Math.min(intensity + delta * 0.4, 1);
      setIntensity(newIntensity);

      // 1. Time Dilation: Camera slows down as the star eats the world
      camera.position.z -= (3.5 * (1 - newIntensity)) * delta;

      // 2. FOV Expansion (The "Pull" into the homepage)
      camera.fov = 60 + Math.pow(newIntensity, 4) * 120;
      camera.updateProjectionMatrix();

      // 3. Singularity Growth (The Explosion)
      if (singularityRef.current) {
        const scale = 1 + Math.pow(newIntensity, 5) * 300;
        singularityRef.current.scale.set(scale, scale, scale);
      }

      // 4. Final Landing Trigger
      if (newIntensity >= 0.99) {
        onComplete();
      }
    }

    // Heavy Rumble Shake
    const shake = 0.005 + intensity * 0.1;
    camera.position.x += (Math.random() - 0.5) * shake;
    camera.position.y += (Math.random() - 0.5) * shake;
  });

  return (
    <>
      <color attach="background" args={['#000000']} />
      <fog attach="fog" args={['#000', 1, 25]} />
      
      <EffectComposer>
        <Bloom 
          intensity={1.8 + intensity * 6} 
          radius={0.8} 
          luminanceThreshold={0.1}
        />
        <Vignette darkness={1.1 + intensity} />
      </EffectComposer>

      {/* The Singularity (The Star) */}
      <mesh ref={singularityRef} position={[0, 0, -24.8]}>
        <sphereGeometry args={[0.4, 64, 64]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      
      <CinematicTunnel speedFactor={1 + intensity * 3} />
    </>
  );
}

const DataBlackHole = ({ onComplete }) => (
  <div style={{ width: '100vw', height: '100vh', background: '#000' }}>
    <Canvas camera={{ position: [0, 0, 1], fov: 60 }} gl={{ antialias: true }}>
      <TunnelScene onComplete={onComplete} />
    </Canvas>
    {/* Cinematic Black Bars */}
    <div style={{ position: 'absolute', top: 0, width: '100%', height: '8vh', background: '#000', zIndex: 10 }} />
    <div style={{ position: 'absolute', bottom: 0, width: '100%', height: '8vh', background: '#000', zIndex: 10 }} />
  </div>
);

export default DataBlackHole;