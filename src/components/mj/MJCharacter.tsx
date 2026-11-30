"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMJStore } from "@/store/useMJStore";

export function MJCharacter() {
  const stageRootRef = useRef<THREE.Group>(null);
  const pivotRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftFootRef = useRef<THREE.Group>(null);
  const rightFootRef = useRef<THREE.Group>(null);
  const spotLightRef = useRef<THREE.PointLight>(null);

  const tileRefs = useRef<(THREE.Mesh | null)[]>([]);
  const tileCoords = useMemo(() => {
    const arr: [number, number][] = [];
    for (let x = -1; x <= 1; x++) {
      for (let z = -1; z <= 1; z++) {
        arr.push([x * 0.62, z * 0.62]);
      }
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const store = useMJStore.getState();
    const mode = store.mode;
    const dir = store.scrollDirection;
    const scrollSpd = store.scrollVelocity;

    const pivot = pivotRef.current;
    const body = bodyRef.current;
    const head = headRef.current;
    const leftArm = leftArmRef.current;
    const rightArm = rightArmRef.current;
    const leftLeg = leftLegRef.current;
    const rightLeg = rightLegRef.current;
    const leftFoot = leftFootRef.current;
    const rightFoot = rightFootRef.current;

    if (
      !pivot ||
      !body ||
      !head ||
      !leftArm ||
      !rightArm ||
      !leftLeg ||
      !rightLeg ||
      !leftFoot ||
      !rightFoot
    ) {
      return;
    }

    // Target pose variables
    let pivotPosX = 0;
    let pivotPosY = 0;
    let pivotRotX = 0;
    let pivotRotY = 0;
    let pivotRotZ = 0;

    let bodyRotY = 0;
    let headRotX = 0;
    let headRotY = 0;
    let headRotZ = 0;

    let lArmX = 0.08;
    let lArmZ = 0.14;
    let rArmX = 0.08;
    let rArmZ = -0.14;

    let lLegX = 0;
    let lLegZ = 0.04;
    let rLegX = 0;
    let rLegZ = -0.04;

    let lFootX = 0;
    let rFootX = 0;

    if (mode === "idle") {
      // Cool rhythmic concert idle
      pivotPosY = Math.sin(t * 2.4) * 0.025;
      headRotY = Math.sin(t * 1.1) * 0.14;
      headRotX = 0.08 + Math.sin(t * 2.4) * 0.04;
      lArmX = Math.sin(t * 2.4) * 0.06;
      rArmX = -Math.sin(t * 2.4) * 0.06;
    } else if (mode === "moonwalk") {
      // Iconic sideways Moonwalk glide synced with page scroll
      const cycle = t * (6.5 + scrollSpd * 2.4);
      const stride = Math.sin(cycle);
      pivotRotY = dir > 0 ? Math.PI * 0.42 : -Math.PI * 0.42;
      pivotPosX = Math.sin(cycle * 0.5) * 0.08 * dir;
      pivotPosY = Math.abs(Math.cos(cycle)) * 0.03;
      bodyRotY = Math.sin(cycle) * 0.08;
      headRotX = 0.14;
      headRotY = -pivotRotY * 0.35;

      lLegX = stride * 0.48;
      rLegX = -stride * 0.48;
      // Back foot pops onto toe while front foot glides flat
      lFootX = stride < 0 ? 0.52 : -0.06;
      rFootX = stride > 0 ? 0.52 : -0.06;

      lArmX = -stride * 0.5;
      rArmX = stride * 0.5;
      lArmZ = 0.22;
      rArmZ = -0.22;
    } else if (mode === "dance") {
      // High-energy 117 BPM groove + white glove point
      const beat = t * 9.5;
      pivotPosY = Math.abs(Math.sin(beat)) * 0.12;
      pivotPosX = Math.sin(beat * 0.5) * 0.16;
      pivotRotY = Math.sin(beat * 0.5) * 0.45;
      bodyRotY = Math.cos(beat) * 0.25;
      headRotZ = Math.sin(beat) * 0.14;

      // Left hand on fedora brim, right glowing glove waving skyward
      lArmX = -1.25;
      lArmZ = -0.35;
      rArmX = -2.35 + Math.sin(beat) * 0.35;
      rArmZ = -0.45 + Math.cos(beat) * 0.25;

      lLegX = Math.sin(beat) * 0.45;
      rLegX = -Math.sin(beat) * 0.45;
      lLegZ = 0.12;
      rLegZ = -0.12;
    } else if (mode === "impatient") {
      // Hand on hip + rapid right-foot tap
      headRotZ = 0.16;
      headRotY = Math.sin(t * 1.4) * 0.22;
      lArmX = -0.35;
      lArmZ = 0.55;
      rArmX = -0.15;
      rArmZ = -0.42;

      const tap = Math.max(0, Math.sin(t * 12));
      rLegX = -0.12 - tap * 0.08;
      rFootX = -tap * 0.42;
      pivotPosY = tap * 0.012;
    } else if (mode === "lean") {
      // Smooth Criminal 45-degree anti-gravity forward lean
      pivotRotX = 0.68;
      pivotPosY = -0.06;
      headRotX = -0.25;
      lArmX = -0.15;
      rArmX = -0.15;
      lArmZ = 0.12;
      rArmZ = -0.12;
    } else if (mode === "spin") {
      // 360-degree high-speed concert spin
      pivot.rotation.y += dt * 15;
      pivotRotY = pivot.rotation.y;
      pivotPosY = 0.06 + Math.abs(Math.sin(t * 10)) * 0.06;
      lArmX = -1.1;
      lArmZ = 0.4;
      rArmX = -1.1;
      rArmZ = -0.4;
      rLegX = -0.25;
    } else if (mode === "thriller") {
      // Thriller zombie groove
      const zBeat = t * 6.5;
      pivotRotY = Math.sin(zBeat * 0.5) * 0.35;
      pivotRotZ = Math.sin(zBeat) * 0.1;
      headRotZ = Math.sin(zBeat) * 0.25;
      headRotX = 0.18;

      lArmX = -1.45 + Math.sin(zBeat) * 0.25;
      lArmZ = 0.25;
      rArmX = -1.45 - Math.sin(zBeat) * 0.25;
      rArmZ = -0.25;

      lLegX = Math.sin(zBeat) * 0.3;
      rLegX = -Math.sin(zBeat) * 0.3;
    } else if (mode === "toeStand") {
      // Billie Jean tip-toe freeze
      pivotPosY = 0.14;
      lFootX = 0.72;
      rFootX = 0.72;
      headRotX = -0.15;
      lArmX = -1.35;
      lArmZ = -0.35;
      rArmX = -2.45;
      rArmZ = -0.35;
    } else if (mode === "dodge") {
      // Cheeky dodge sidestep + hat tip
      pivotPosX = Math.sin(t * 14) * 0.36;
      pivotRotZ = -pivotPosX * 0.55;
      pivotRotY = Math.sin(t * 14) * 0.45;
      lArmX = -1.4;
      lArmZ = -0.35;
      rArmX = -0.5;
      rArmZ = -0.55;
    }

    const lerpRate = 10 * dt;
    pivot.position.x = THREE.MathUtils.lerp(pivot.position.x, pivotPosX, lerpRate);
    pivot.position.y = THREE.MathUtils.lerp(pivot.position.y, pivotPosY, lerpRate);
    pivot.rotation.x = THREE.MathUtils.lerp(pivot.rotation.x, pivotRotX, lerpRate);
    if (mode !== "spin") {
      // Keep rotation.y within [-PI, PI] when returning from spin
      const currentY = ((pivot.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
      pivot.rotation.y = THREE.MathUtils.lerp(currentY, pivotRotY, lerpRate);
    }
    pivot.rotation.z = THREE.MathUtils.lerp(pivot.rotation.z, pivotRotZ, lerpRate);

    body.rotation.y = THREE.MathUtils.lerp(body.rotation.y, bodyRotY, lerpRate);
    head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, headRotX, lerpRate);
    head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, headRotY, lerpRate);
    head.rotation.z = THREE.MathUtils.lerp(head.rotation.z, headRotZ, lerpRate);

    leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, lArmX, lerpRate);
    leftArm.rotation.z = THREE.MathUtils.lerp(leftArm.rotation.z, lArmZ, lerpRate);
    rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, rArmX, lerpRate);
    rightArm.rotation.z = THREE.MathUtils.lerp(rightArm.rotation.z, rArmZ, lerpRate);

    leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, lLegX, lerpRate);
    leftLeg.rotation.z = THREE.MathUtils.lerp(leftLeg.rotation.z, lLegZ, lerpRate);
    rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, rLegX, lerpRate);
    rightLeg.rotation.z = THREE.MathUtils.lerp(rightLeg.rotation.z, rLegZ, lerpRate);

    leftFoot.rotation.x = THREE.MathUtils.lerp(leftFoot.rotation.x, lFootX, lerpRate);
    rightFoot.rotation.x = THREE.MathUtils.lerp(rightFoot.rotation.x, rFootX, lerpRate);

    // Animate 3D Billie Jean stage floor tiles underneath him
    tileRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      let targetEmissive = 0.08;
      if (mode === "toeStand" || mode === "spin") {
        targetEmissive = 0.85;
      } else if (mode === "dance" || mode === "thriller") {
        targetEmissive = Math.sin(t * 9 + idx * 1.3) > 0.15 ? 0.85 : 0.12;
      } else if (mode === "moonwalk") {
        targetEmissive = Math.sin(t * 10 + idx) > 0.2 ? 0.72 : 0.1;
      } else if (mode === "impatient") {
        targetEmissive = idx === 4 || idx === 7 ? 0.35 + Math.abs(Math.sin(t * 12)) * 0.55 : 0.06;
      } else if (idx === 4) {
        targetEmissive = 0.25 + Math.sin(t * 2.4) * 0.08;
      }
      mat.emissiveIntensity = THREE.MathUtils.lerp(
        mat.emissiveIntensity,
        targetEmissive,
        12 * dt
      );
      mat.emissive.set(mode === "thriller" ? "#e11d48" : "#f5c542");
    });

    if (spotLightRef.current) {
      spotLightRef.current.position.x = Math.sin(t * 2.2) * 1.4;
      spotLightRef.current.color.set(
        mode === "thriller" ? "#e11d48" : mode === "lean" ? "#fffbeb" : "#f5c542"
      );
    }
  });

  return (
    <group ref={stageRootRef} position={[0, -1.05, 0]}>
      {/* Concert Lighting */}
      <ambientLight intensity={0.65} />
      <directionalLight position={[2.5, 4.5, 3.5]} intensity={1.8} color="#fffbeb" />
      <pointLight ref={spotLightRef} position={[0, 3.2, 2]} intensity={3.2} color="#f5c542" />
      <pointLight position={[-2.2, 1.5, -1.5]} intensity={1.8} color="#e11d48" />

      {/* 3x3 Light-Up Billie Jean Stage Floor */}
      <group position={[0, -0.02, 0]}>
        {tileCoords.map(([x, z], idx) => (
          <mesh
            key={`${x}-${z}`}
            ref={(el) => {
              tileRefs.current[idx] = el;
            }}
            position={[x, 0, z]}
          >
            <boxGeometry args={[0.56, 0.04, 0.56]} />
            <meshStandardMaterial
              color="#14111f"
              emissive="#f5c542"
              emissiveIntensity={0.1}
              metalness={0.45}
              roughness={0.35}
            />
          </mesh>
        ))}
      </group>

      {/* Character Pivot anchored at floor level (for Smooth Criminal 45° Lean!) */}
      <group ref={pivotRef} position={[0, 0, 0]}>
        {/* Left Leg (hip at y = 0.95) */}
        <group ref={leftLegRef} position={[-0.14, 0.95, 0]}>
          <mesh position={[0, -0.36, 0]}>
            <cylinderGeometry args={[0.085, 0.072, 0.72, 14]} />
            <meshStandardMaterial color="#09090b" roughness={0.6} />
          </mesh>
          {/* White Sock */}
          <mesh position={[0, -0.78, 0]}>
            <cylinderGeometry args={[0.068, 0.065, 0.14, 14]} />
            <meshStandardMaterial color="#ffffff" emissive="#f8fafc" emissiveIntensity={0.25} />
          </mesh>
          {/* Black Loafer */}
          <group ref={leftFootRef} position={[0, -0.88, 0.02]}>
            <mesh position={[0, 0, 0.05]}>
              <boxGeometry args={[0.13, 0.08, 0.24]} />
              <meshStandardMaterial color="#050507" metalness={0.7} roughness={0.2} />
            </mesh>
          </group>
        </group>

        {/* Right Leg (hip at y = 0.95) */}
        <group ref={rightLegRef} position={[0.14, 0.95, 0]}>
          <mesh position={[0, -0.36, 0]}>
            <cylinderGeometry args={[0.085, 0.072, 0.72, 14]} />
            <meshStandardMaterial color="#09090b" roughness={0.6} />
          </mesh>
          {/* White Sock */}
          <mesh position={[0, -0.78, 0]}>
            <cylinderGeometry args={[0.068, 0.065, 0.14, 14]} />
            <meshStandardMaterial color="#ffffff" emissive="#f8fafc" emissiveIntensity={0.25} />
          </mesh>
          {/* Black Loafer */}
          <group ref={rightFootRef} position={[0, -0.88, 0.02]}>
            <mesh position={[0, 0, 0.05]}>
              <boxGeometry args={[0.13, 0.08, 0.24]} />
              <meshStandardMaterial color="#050507" metalness={0.7} roughness={0.2} />
            </mesh>
          </group>
        </group>

        {/* Upper Body & Torso */}
        <group ref={bodyRef} position={[0, 0.95, 0]}>
          {/* Sequin Jacket Torso */}
          <mesh position={[0, 0.36, 0]}>
            <boxGeometry args={[0.46, 0.68, 0.24]} />
            <meshStandardMaterial color="#111118" metalness={0.65} roughness={0.28} />
          </mesh>
          {/* White V-Shirt Center */}
          <mesh position={[0, 0.42, 0.125]}>
            <boxGeometry args={[0.12, 0.44, 0.02]} />
            <meshStandardMaterial color="#f8fafc" emissive="#f8fafc" emissiveIntensity={0.18} />
          </mesh>
          {/* Gold Sequin Lapels & Belt */}
          <mesh position={[0, 0.05, 0.126]}>
            <boxGeometry args={[0.47, 0.06, 0.02]} />
            <meshStandardMaterial color="#f5c542" metalness={0.85} roughness={0.2} emissive="#f5c542" emissiveIntensity={0.22} />
          </mesh>
          <mesh position={[-0.1, 0.48, 0.126]} rotation={[0, 0, -0.25]}>
            <boxGeometry args={[0.05, 0.32, 0.02]} />
            <meshStandardMaterial color="#f5c542" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0.1, 0.48, 0.126]} rotation={[0, 0, 0.25]}>
            <boxGeometry args={[0.05, 0.32, 0.02]} />
            <meshStandardMaterial color="#f5c542" metalness={0.85} roughness={0.2} />
          </mesh>

          {/* Left Arm */}
          <group ref={leftArmRef} position={[-0.31, 0.64, 0]}>
            <mesh position={[0, -0.28, 0]}>
              <cylinderGeometry args={[0.065, 0.055, 0.56, 12]} />
              <meshStandardMaterial color="#111118" metalness={0.5} roughness={0.35} />
            </mesh>
            <mesh position={[0, -0.6, 0]}>
              <sphereGeometry args={[0.065, 12, 12]} />
              <meshStandardMaterial color="#d4a373" roughness={0.6} />
            </mesh>
          </group>

          {/* Right Arm + Iconic Glowing White Sequin Glove */}
          <group ref={rightArmRef} position={[0.31, 0.64, 0]}>
            <mesh position={[0, -0.28, 0]}>
              <cylinderGeometry args={[0.065, 0.055, 0.56, 12]} />
              <meshStandardMaterial color="#111118" metalness={0.5} roughness={0.35} />
            </mesh>
            {/* White Sequin Glove */}
            <mesh position={[0, -0.6, 0]}>
              <sphereGeometry args={[0.074, 14, 14]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive="#ffffff"
                emissiveIntensity={0.55}
                metalness={0.65}
                roughness={0.2}
              />
            </mesh>
          </group>

          {/* Head + Tilted Black Fedora */}
          <group ref={headRef} position={[0, 0.84, 0]}>
            {/* Head */}
            <mesh position={[0, 0.1, 0]}>
              <sphereGeometry args={[0.17, 18, 18]} />
              <meshStandardMaterial color="#d4a373" roughness={0.55} />
            </mesh>
            {/* Dark Sunglasses */}
            <mesh position={[0, 0.11, 0.15]}>
              <boxGeometry args={[0.22, 0.055, 0.04]} />
              <meshStandardMaterial color="#050507" metalness={0.9} roughness={0.1} />
            </mesh>
            {/* Iconic Tilted Fedora Hat */}
            <group position={[0, 0.23, 0.02]} rotation={[0.18, 0, -0.1]}>
              {/* Brim */}
              <mesh position={[0, 0, 0]}>
                <cylinderGeometry args={[0.32, 0.34, 0.025, 24]} />
                <meshStandardMaterial color="#09090b" roughness={0.5} />
              </mesh>
              {/* Crown */}
              <mesh position={[0, 0.11, 0]}>
                <cylinderGeometry args={[0.16, 0.19, 0.2, 20]} />
                <meshStandardMaterial color="#09090b" roughness={0.5} />
              </mesh>
              {/* Gold Fedora Band */}
              <mesh position={[0, 0.03, 0]}>
                <cylinderGeometry args={[0.195, 0.195, 0.035, 20]} />
                <meshStandardMaterial
                  color="#f5c542"
                  metalness={0.8}
                  roughness={0.2}
                  emissive="#f5c542"
                  emissiveIntensity={0.2}
                />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
