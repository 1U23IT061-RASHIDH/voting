import React, { Component, Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshReflectorMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function ClassicalColumn({ position }) {
  return (
    <group position={position}>
      {/* Base */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.42, 0.28, 0.42]} />
        <meshStandardMaterial color="#dfd8ca" roughness={0.45} metalness={0.08} />
      </mesh>
      {/* Shaft */}
      <mesh position={[0, 1.75, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.14, 0.17, 3.0, 20]} />
        <meshStandardMaterial color="#ede6d8" roughness={0.42} metalness={0.06} />
      </mesh>
      {/* Capital */}
      <mesh position={[0, 3.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.44, 0.22, 0.44]} />
        <meshStandardMaterial color="#D9BC83" roughness={0.35} metalness={0.45} />
      </mesh>
    </group>
  );
}

function WindowBay({ position, width = 0.55, height = 1.1 }) {
  return (
    <group position={position}>
      {/* Frame */}
      <mesh>
        <boxGeometry args={[width + 0.1, height + 0.1, 0.08]} />
        <meshStandardMaterial color="#1a2438" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Warm glowing glass */}
      <mesh position={[0, 0, 0.03]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          color="#ffdca0"
          emissive="#e6a84c"
          emissiveIntensity={1.35}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function CampusTree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.14, 1.1, 10]} />
        <meshStandardMaterial color="#2a1f18" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial color="#162b26" roughness={0.85} />
      </mesh>
      <mesh position={[0.25, 1.85, 0.15]} castShadow>
        <dodecahedronGeometry args={[0.52, 1]} />
        <meshStandardMaterial color="#1d3830" roughness={0.82} />
      </mesh>
      <mesh position={[-0.22, 1.75, -0.1]} castShadow>
        <dodecahedronGeometry args={[0.48, 1]} />
        <meshStandardMaterial color="#142621" roughness={0.85} />
      </mesh>
    </group>
  );
}

function StudentSilhouette({ position, rotationY = 0 }) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Torso */}
      <mesh position={[0, 0.62, 0]} castShadow>
        <capsuleGeometry args={[0.12, 0.42, 6, 10]} />
        <meshStandardMaterial color="#0b101b" roughness={0.7} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.04, 0]} castShadow>
        <sphereGeometry args={[0.11, 12, 12]} />
        <meshStandardMaterial color="#0b101b" roughness={0.7} />
      </mesh>
      {/* Legs */}
      <mesh position={[-0.06, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.04, 0.44, 8]} />
        <meshStandardMaterial color="#090d16" roughness={0.8} />
      </mesh>
      <mesh position={[0.06, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.04, 0.44, 8]} />
        <meshStandardMaterial color="#090d16" roughness={0.8} />
      </mesh>
    </group>
  );
}

function PathwayLantern({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.65, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.06, 1.3, 10]} />
        <meshStandardMaterial color="#1d2433" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0, 1.35, 0]}>
        <sphereGeometry args={[0.11, 12, 12]} />
        <meshStandardMaterial
          color="#fff1d0"
          emissive="#D9BC83"
          emissiveIntensity={2.6}
        />
      </mesh>
      <pointLight position={[0, 1.38, 0]} color="#f5cf86" intensity={1.8} distance={5} decay={2} />
    </group>
  );
}

function GrandUniversityBuilding() {
  const columnPositions = [-2.25, -1.35, -0.45, 0.45, 1.35, 2.25];

  const pedimentGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-3.15, 0);
    shape.lineTo(3.15, 0);
    shape.lineTo(0, 1.45);
    shape.closePath();
    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 1.5,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 2,
    });
    geom.center();
    return geom;
  }, []);

  return (
    <group position={[0, 0, -1.8]}>
      {/* Grand Stylobate Steps */}
      <mesh position={[0, 0.14, 1.6]} receiveShadow castShadow>
        <boxGeometry args={[7.4, 0.28, 3.6]} />
        <meshStandardMaterial color="#cfc8b8" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.36, 1.45]} receiveShadow castShadow>
        <boxGeometry args={[6.8, 0.22, 3.2]} />
        <meshStandardMaterial color="#dcd5c7" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.56, 1.3]} receiveShadow castShadow>
        <boxGeometry args={[6.2, 0.2, 2.8]} />
        <meshStandardMaterial color="#e7e0d2" roughness={0.46} />
      </mesh>

      {/* Main Central Hall */}
      <mesh position={[0, 2.55, -0.25]} castShadow receiveShadow>
        <boxGeometry args={[6.2, 4.1, 3.4]} />
        <meshStandardMaterial color="#dad2c3" roughness={0.55} metalness={0.05} />
      </mesh>

      {/* Grand Entrance Doorway */}
      <mesh position={[0, 1.75, 1.46]}>
        <boxGeometry args={[1.4, 2.2, 0.12]} />
        <meshStandardMaterial color="#1a1410" roughness={0.4} metalness={0.35} />
      </mesh>
      <mesh position={[0, 1.75, 1.53]}>
        <planeGeometry args={[1.1, 1.9]} />
        <meshStandardMaterial
          color="#ffe4ad"
          emissive="#d9a44c"
          emissiveIntensity={1.1}
          roughness={0.25}
        />
      </mesh>

      {/* Portico Columns */}
      <group position={[0, 0.66, 2.15]}>
        {columnPositions.map((x) => (
          <ClassicalColumn key={x} position={[x, 0, 0]} />
        ))}
      </group>

      {/* Entablature Beam */}
      <mesh position={[0, 4.3, 1.55]} castShadow receiveShadow>
        <boxGeometry args={[6.4, 0.45, 1.7]} />
        <meshStandardMaterial color="#e8e1d3" roughness={0.42} />
      </mesh>
      {/* Gold Frieze Trim */}
      <mesh position={[0, 4.15, 2.41]}>
        <boxGeometry args={[6.1, 0.08, 0.04]} />
        <meshStandardMaterial color="#D9BC83" metalness={0.65} roughness={0.25} />
      </mesh>

      {/* Classical Pediment */}
      <mesh geometry={pedimentGeometry} position={[0, 5.2, 1.55]} castShadow receiveShadow>
        <meshStandardMaterial color="#e3dccd" roughness={0.46} />
      </mesh>

      {/* Central Rotunda Drum */}
      <mesh position={[0, 5.3, -0.3]} castShadow receiveShadow>
        <cylinderGeometry args={[1.75, 1.85, 1.8, 32]} />
        <meshStandardMaterial color="#dfd7c8" roughness={0.5} />
      </mesh>
      {/* Rotunda Dome */}
      <mesh position={[0, 6.2, -0.3]} castShadow>
        <sphereGeometry args={[1.72, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial color="#1f3459" metalness={0.55} roughness={0.32} />
      </mesh>
      {/* Dome Gold Ribs & Finial */}
      <mesh position={[0, 7.95, -0.3]} castShadow>
        <cylinderGeometry args={[0.18, 0.28, 0.55, 16]} />
        <meshStandardMaterial color="#D9BC83" metalness={0.78} roughness={0.2} />
      </mesh>
      <mesh position={[0, 8.45, -0.3]} castShadow>
        <coneGeometry args={[0.12, 0.65, 12]} />
        <meshStandardMaterial color="#D9BC83" metalness={0.85} roughness={0.18} />
      </mesh>

      {/* Left Academic Wing */}
      <group position={[-5.4, 0, -0.6]}>
        <mesh position={[0, 1.9, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.8, 3.8, 2.8]} />
          <meshStandardMaterial color="#d2cabe" roughness={0.58} />
        </mesh>
        {/* Wing Cornice */}
        <mesh position={[0, 3.9, 0]} castShadow>
          <boxGeometry args={[5.05, 0.24, 3.05]} />
          <meshStandardMaterial color="#e5ded0" roughness={0.45} />
        </mesh>
        {/* Wing Windows */}
        {[-1.5, 0, 1.5].map((wx) => (
          <React.Fragment key={wx}>
            <WindowBay position={[wx, 2.65, 1.42]} />
            <WindowBay position={[wx, 1.25, 1.42]} />
          </React.Fragment>
        ))}
      </group>

      {/* Right Academic Wing */}
      <group position={[5.4, 0, -0.6]}>
        <mesh position={[0, 1.9, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.8, 3.8, 2.8]} />
          <meshStandardMaterial color="#d2cabe" roughness={0.58} />
        </mesh>
        <mesh position={[0, 3.9, 0]} castShadow>
          <boxGeometry args={[5.05, 0.24, 3.05]} />
          <meshStandardMaterial color="#e5ded0" roughness={0.45} />
        </mesh>
        {[-1.5, 0, 1.5].map((wx) => (
          <React.Fragment key={wx}>
            <WindowBay position={[wx, 2.65, 1.42]} />
            <WindowBay position={[wx, 1.25, 1.42]} />
          </React.Fragment>
        ))}
      </group>

      {/* Warm Portico Interior Light */}
      <pointLight position={[0, 2.8, 1.9]} color="#ffcf82" intensity={4.5} distance={7} decay={2} />
    </group>
  );
}

function CampusGrounds() {
  return (
    <group>
      {/* Reflective Grand Courtyard */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1.5]} receiveShadow>
        <planeGeometry args={[46, 36]} />
        <MeshReflectorMaterial
          blur={[320, 90]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={18}
          roughness={0.62}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#0e1626"
          metalness={0.45}
          mirror={0.35}
        />
      </mesh>

      {/* Central Stone Promenade */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 4.4]} receiveShadow>
        <planeGeometry args={[3.4, 9.5]} />
        <meshStandardMaterial color="#232c3d" roughness={0.75} metalness={0.15} />
      </mesh>
      {/* Gold Border Inlays along Promenade */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.72, 0.02, 4.4]}>
        <planeGeometry args={[0.06, 9.5]} />
        <meshStandardMaterial color="#D9BC83" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.72, 0.02, 4.4]}>
        <planeGeometry args={[0.06, 9.5]} />
        <meshStandardMaterial color="#D9BC83" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Pathway Lanterns */}
      <PathwayLantern position={[-2.1, 0, 2.4]} />
      <PathwayLantern position={[2.1, 0, 2.4]} />
      <PathwayLantern position={[-2.1, 0, 5.2]} />
      <PathwayLantern position={[2.1, 0, 5.2]} />

      {/* Campus Trees */}
      <CampusTree position={[-6.2, 0, 2.5]} scale={1.1} />
      <CampusTree position={[-7.8, 0, 4.8]} scale={1.25} />
      <CampusTree position={[6.2, 0, 2.5]} scale={1.15} />
      <CampusTree position={[7.8, 0, 4.8]} scale={1.2} />
      <CampusTree position={[-9.2, 0, 0.6]} scale={1.35} />
      <CampusTree position={[9.2, 0, 0.6]} scale={1.35} />

      {/* Subtle Student Silhouettes */}
      <StudentSilhouette position={[-0.95, 0.02, 3.2]} rotationY={0.35} />
      <StudentSilhouette position={[-0.55, 0.02, 3.4]} rotationY={-0.4} />
      <StudentSilhouette position={[1.1, 0.02, 4.2]} rotationY={-0.2} />
      <StudentSilhouette position={[0.25, 0.66, 0.7]} rotationY={0.1} />
    </group>
  );
}

function SunsetHalo() {
  return (
    <Float speed={0.8} rotationIntensity={0.05} floatIntensity={0.15}>
      <mesh position={[0, 5.5, -14]}>
        <circleGeometry args={[9.5, 48]} />
        <meshBasicMaterial color="#D9BC83" transparent opacity={0.11} />
      </mesh>
      <mesh position={[0, 4.8, -13.5]}>
        <circleGeometry args={[5.5, 48]} />
        <meshBasicMaterial color="#f5cf86" transparent opacity={0.14} />
      </mesh>
    </Float>
  );
}

function CameraRig({ pointerRef }) {
  useFrame((state) => {
    const targetX = pointerRef.current.x * 1.1;
    const targetY = 2.9 + pointerRef.current.y * 0.45;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04);
    state.camera.lookAt(0, 2.5, -1.2);
  });
  return null;
}

function FallbackArchitecturalBackdrop() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0b1324] via-[#13223f] to-[#080B12]">
      <div className="absolute top-1/4 w-[520px] h-[520px] rounded-full bg-champagne/15 blur-[120px]" />
      <svg
        viewBox="0 0 800 460"
        className="w-full max-w-4xl opacity-80 drop-shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
        fill="none"
      >
        <path d="M120 380H680" stroke="#D9BC83" strokeWidth="2" strokeOpacity="0.6" />
        <rect x="230" y="190" width="340" height="190" fill="#172B50" fillOpacity="0.7" stroke="#D9BC83" strokeOpacity="0.4" />
        <path d="M210 190L400 95L590 190H210Z" fill="#0d182e" stroke="#D9BC83" strokeWidth="2" />
        <path d="M315 125C315 72 485 72 485 125" fill="#172B50" stroke="#D9BC83" strokeWidth="1.8" />
        {[265, 315, 365, 435, 485, 535].map((x) => (
          <rect key={x} x={x} y="195" width="14" height="180" fill="#F5F0E6" fillOpacity="0.22" />
        ))}
      </svg>
    </div>
  );
}

export default function UniversityScene() {
  const pointerRef = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -((e.clientY / window.innerHeight) * 2 - 1);
    pointerRef.current = { x, y };
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className="absolute inset-0 w-full h-full overflow-hidden"
      aria-hidden="true"
    >
      <WebGLErrorBoundary fallback={<FallbackArchitecturalBackdrop />}>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 2.9, 10.6], fov: 42, near: 0.1, far: 100 }}
          gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.08 }}
        >
          <color attach="background" args={["#080B12"]} />
          <fog attach="fog" args={["#090e1a", 12, 34]} />

          {/* Cinematic Sunset & Sapphire Lighting */}
          <ambientLight intensity={0.45} color="#7d96c4" />
          <hemisphereLight args={["#2d4a80", "#080B12", 0.65]} />
          <directionalLight
            position={[7, 9, 6]}
            intensity={2.4}
            color="#f6cf88"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-near={1}
            shadow-camera-far={30}
            shadow-camera-left={-12}
            shadow-camera-right={12}
            shadow-camera-top={12}
            shadow-camera-bottom={-6}
          />
          <spotLight
            position={[-6, 8, 8]}
            angle={0.45}
            penumbra={0.8}
            intensity={1.6}
            color="#3e64a8"
          />

          <Suspense fallback={null}>
            <SunsetHalo />
            <GrandUniversityBuilding />
            <CampusGrounds />
            <Sparkles
              count={85}
              scale={[18, 9, 14]}
              position={[0, 3.5, 0]}
              size={2.2}
              speed={0.28}
              opacity={0.55}
              color="#D9BC83"
            />
          </Suspense>

          <CameraRig pointerRef={pointerRef} />
        </Canvas>
      </WebGLErrorBoundary>

      {/* Atmospheric Vignette & Gradient Overlays for readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/15 to-obsidian/65" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/55" />
    </div>
  );
}
