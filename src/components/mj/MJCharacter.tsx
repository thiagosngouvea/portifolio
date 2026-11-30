"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { mjPointer } from "@/lib/mjPointer";
import { useMJStore } from "@/store/useMJStore";

const RUNWAY_COLS = 15;
const RUNWAY_ROWS = 3;
const TILE_PITCH = 0.72;

export function MJCharacter() {
  const stageRootRef = useRef<THREE.Group>(null);
  const pivotRef = useRef<THREE.Group>(null);
  const pelvisRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const neckRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const fedoraRef = useRef<THREE.Group>(null);

  const leftShoulderRef = useRef<THREE.Group>(null);
  const leftElbowRef = useRef<THREE.Group>(null);
  const rightShoulderRef = useRef<THREE.Group>(null);
  const rightElbowRef = useRef<THREE.Group>(null);
  const rightGloveRingRef = useRef<THREE.Mesh>(null);

  const leftHipRef = useRef<THREE.Group>(null);
  const leftKneeRef = useRef<THREE.Group>(null);
  const leftAnkleRef = useRef<THREE.Group>(null);

  const rightHipRef = useRef<THREE.Group>(null);
  const rightKneeRef = useRef<THREE.Group>(null);
  const rightAnkleRef = useRef<THREE.Group>(null);

  const beamGroupRef = useRef<THREE.Group>(null);
  const beamMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const spotLightRef = useRef<THREE.PointLight>(null);
  const dustPointsRef = useRef<THREE.Points>(null);
  const pullRingRef = useRef<THREE.Mesh>(null);
  const lastPullSeqRef = useRef(0);
  const pullElapsedRef = useRef(0);

  const tileRefs = useRef<(THREE.Mesh | null)[]>([]);

  const triggerHatTip = useMJStore((s) => s.triggerHatTip);
  const triggerGloveWave = useMJStore((s) => s.triggerGloveWave);
  const triggerQuickDance = useMJStore((s) => s.triggerQuickDance);
  const setHoveredPart = useMJStore((s) => s.setHoveredPart);

  // Full-width 15x3 Billie Jean runway tile coordinates
  const runwayTiles = useMemo(() => {
    const tiles: { x: number; z: number }[] = [];
    const halfCols = (RUNWAY_COLS - 1) / 2;
    const halfRows = (RUNWAY_ROWS - 1) / 2;
    for (let r = 0; r < RUNWAY_ROWS; r++) {
      for (let c = 0; c < RUNWAY_COLS; c++) {
        tiles.push({
          x: (c - halfCols) * TILE_PITCH,
          z: (r - halfRows) * TILE_PITCH,
        });
      }
    }
    return tiles;
  }, []);

  // Procedural vertical alpha-fade texture for the volumetric spotlight cone
  const beamTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, "rgba(255, 250, 225, 0.36)");
      grad.addColorStop(0.55, "rgba(245, 197, 66, 0.14)");
      grad.addColorStop(1, "rgba(245, 197, 66, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 256);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      beamTexture?.dispose();
    };
  }, [beamTexture]);

  // Floating golden concert dust motes
  const dustGeo = useMemo(() => {
    const count = 48;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2.4;
      positions[i * 3 + 1] = Math.random() * 2.6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.8;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      dustGeo.dispose();
    };
  }, [dustGeo]);

  // Sequin jacket sparkle studs positions
  const sequinStuds = useMemo<[number, number, number][]>(() => {
    const arr: [number, number, number][] = [];
    for (let row = 0; row < 4; row++) {
      const y = 0.24 + row * 0.11;
      arr.push([-0.14, y, 0.128], [0.14, y, 0.128]);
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
    const targetWorldX = store.stageX * 4.2;

    if (store.pullSeq !== lastPullSeqRef.current) {
      lastPullSeqRef.current = store.pullSeq;
      pullElapsedRef.current = 0;
    }
    if (mode === "pullUp") {
      pullElapsedRef.current += dt;
    }

    const stageRoot = stageRootRef.current;
    const pivot = pivotRef.current;
    const pelvis = pelvisRef.current;
    const torso = torsoRef.current;
    const head = headRef.current;
    const fedora = fedoraRef.current;
    const lSh = leftShoulderRef.current;
    const lEl = leftElbowRef.current;
    const rSh = rightShoulderRef.current;
    const rEl = rightElbowRef.current;
    const lHip = leftHipRef.current;
    const lKnee = leftKneeRef.current;
    const lAnkle = leftAnkleRef.current;
    const rHip = rightHipRef.current;
    const rKnee = rightKneeRef.current;
    const rAnkle = rightAnkleRef.current;

    if (
      !stageRoot ||
      !pivot ||
      !pelvis ||
      !torso ||
      !head ||
      !fedora ||
      !lSh ||
      !lEl ||
      !rSh ||
      !rEl ||
      !lHip ||
      !lKnee ||
      !lAnkle ||
      !rHip ||
      !rKnee ||
      !rAnkle
    ) {
      return;
    }

    // Smooth horizontal gliding along the full-width runway
    stageRoot.position.x = THREE.MathUtils.lerp(stageRoot.position.x, targetWorldX, 7 * dt);

    // Pose targets
    let pivotPosX = 0;
    let pivotPosY = 0;
    let pivotRotX = 0;
    let pivotRotY = 0;
    let pivotRotZ = 0;

    let pelvisY = 0.94;
    let torsoRotX = 0.03;
    let torsoRotY = 0;
    let torsoRotZ = 0;

    let headRotX = 0.04;
    let headRotY = 0;
    let headRotZ = 0;
    let fedoraRotX = 0.16;
    let fedoraRotZ = -0.09;

    let lShX = 0.08;
    let lShZ = 0.16;
    let lElX = -0.22;
    let rShX = 0.08;
    let rShZ = -0.16;
    let rElX = -0.22;

    let lHipX = 0;
    let lHipZ = 0.05;
    let lKneeX = 0.04;
    let lAnkleX = 0;

    let rHipX = 0;
    let rHipZ = -0.05;
    let rKneeX = 0.04;
    let rAnkleX = 0;

    // Cursor gaze contribution (active in attentive modes)
    const gazeY = mjPointer.active ? THREE.MathUtils.clamp(mjPointer.x * 0.45, -0.5, 0.5) : 0;
    const gazeX = mjPointer.active ? THREE.MathUtils.clamp(-mjPointer.y * 0.25, -0.25, 0.25) : 0;

    if (mode === "idle") {
      const pulse = Math.sin(t * 2.6);
      pelvisY = 0.94 + Math.abs(pulse) * 0.018;
      torsoRotY = Math.sin(t * 1.3) * 0.08;
      headRotY = gazeY + Math.sin(t * 1.1) * 0.06;
      headRotX = 0.05 + gazeX + pulse * 0.03;
      lShX = 0.06 + pulse * 0.06;
      rShX = 0.06 - pulse * 0.06;
      lElX = -0.28;
      rElX = -0.28;
      lKneeX = 0.06 + Math.max(0, pulse) * 0.06;
      rKneeX = 0.06 + Math.max(0, -pulse) * 0.06;
    } else if (mode === "moonwalk") {
      // Textbook 3/4 side-profile Moonwalk: bent-knee back heel pop + straight-leg flat glide
      const cycle = t * (6.2 + scrollSpd * 2.3);
      const s = Math.sin(cycle);
      const c = Math.cos(cycle);

      pivotRotY = dir > 0 ? 1.24 : -1.24;
      pelvisY = 0.91 + Math.abs(c) * 0.03;
      torsoRotX = 0.08;
      torsoRotY = s * 0.14;
      headRotX = 0.1;
      headRotY = -pivotRotY * 0.48 + gazeY * 0.25;
      fedoraRotX = 0.24;

      // Left leg: bends knee & pops heel when behind (s < 0), straightens & slides flat when forward
      lHipX = s * 0.46;
      lKneeX = s < 0 ? -s * 0.72 : 0.05;
      lAnkleX = s < 0 ? -s * 0.58 : -0.05;

      // Right leg: opposite phase
      rHipX = -s * 0.46;
      rKneeX = s > 0 ? s * 0.72 : 0.05;
      rAnkleX = s > 0 ? s * 0.58 : -0.05;

      // Counter-swinging bent arms
      lShX = -s * 0.45;
      lElX = -0.58;
      lShZ = 0.2;
      rShX = s * 0.45;
      rElX = -0.58;
      rShZ = -0.2;
    } else if (mode === "dance") {
      const beat = t * 9.2;
      const bounce = Math.abs(Math.sin(beat));
      pelvisY = 0.9 + bounce * 0.08;
      pivotPosX = Math.sin(beat * 0.5) * 0.15;
      pivotRotY = Math.sin(beat * 0.5) * 0.48;
      torsoRotY = Math.cos(beat) * 0.26;
      torsoRotZ = Math.sin(beat * 0.5) * 0.1;
      headRotZ = Math.sin(beat) * 0.14;
      headRotY = gazeY * 0.4;

      // Left hand grabs fedora brim; glowing white right glove pumps skyward
      lShX = -1.15;
      lShZ = -0.25;
      lElX = -1.35;

      rShX = -2.1 + Math.sin(beat) * 0.42;
      rShZ = -0.42 + Math.cos(beat) * 0.22;
      rElX = -0.35 + Math.cos(beat) * 0.25;

      lHipX = Math.sin(beat) * 0.42;
      lKneeX = Math.max(0, Math.sin(beat)) * 0.48;
      rHipX = -Math.sin(beat) * 0.42;
      rKneeX = Math.max(0, -Math.sin(beat)) * 0.48;
      lHipZ = 0.1;
      rHipZ = -0.1;
    } else if (mode === "impatient") {
      // Hand on hip + checking wrist + rapid right foot tap watching cursor
      headRotZ = 0.15;
      headRotY = gazeY * 0.8 + Math.sin(t * 1.4) * 0.12;
      headRotX = 0.06 + gazeX;
      torsoRotZ = -0.05;

      lShX = -0.32;
      lShZ = 0.58;
      lElX = -1.25;

      rShX = -0.75;
      rShZ = -0.18;
      rElX = -1.1;

      const tap = Math.max(0, Math.sin(t * 13));
      rHipX = -0.08 - tap * 0.06;
      rKneeX = 0.14 + tap * 0.08;
      rAnkleX = -tap * 0.52;
      pelvisY = 0.93 + tap * 0.01;
    } else if (mode === "hatTip") {
      // Dramatic Smooth Criminal fedora tip
      const snap = Math.sin(t * 4.5) * 0.08;
      pelvisY = 0.89;
      lKneeX = 0.24;
      rKneeX = 0.24;
      lHipX = -0.12;
      rHipX = -0.12;
      torsoRotX = 0.12;
      headRotX = 0.34 + snap;
      headRotY = gazeY * 0.5;
      fedoraRotX = 0.38;
      lShX = -1.45;
      lShZ = -0.22;
      lElX = -1.45;
      rShX = -0.15;
      rShZ = -0.28;
      rElX = -0.3;
    } else if (mode === "gloveWave") {
      // Iconic white glove flourish
      const wave = Math.sin(t * 8);
      pelvisY = 0.96;
      torsoRotY = -0.25;
      headRotY = gazeY * 0.65;
      headRotX = -0.08 + gazeX;
      rShX = -2.45;
      rShZ = -0.35 + wave * 0.22;
      rElX = -0.28 + wave * 0.2;
      lShX = -0.25;
      lShZ = 0.45;
      lElX = -0.95;
      rKneeX = 0.16;
      rHipX = -0.12;
    } else if (mode === "lean") {
      // Smooth Criminal 45-degree anti-gravity forward lean anchored at shoes!
      pivotRotX = 0.68;
      pivotPosY = -0.04;
      headRotX = -0.22;
      fedoraRotX = 0.32;
      lShX = -0.1;
      rShX = -0.1;
      lElX = -0.12;
      rElX = -0.12;
    } else if (mode === "spin") {
      // High-speed 360-degree concert pirouette
      pivot.rotation.y += dt * 16;
      pivotRotY = pivot.rotation.y;
      pelvisY = 0.98;
      lShX = -0.95;
      lShZ = 0.35;
      lElX = -1.1;
      rShX = -0.95;
      rShZ = -0.35;
      rElX = -1.1;
      rHipX = -0.25;
      rKneeX = 0.45;
    } else if (mode === "thriller") {
      // Thriller zombie groove
      const zBeat = t * 6.5;
      pivotRotY = Math.sin(zBeat * 0.5) * 0.36;
      torsoRotZ = Math.sin(zBeat) * 0.14;
      torsoRotX = 0.14;
      headRotZ = Math.sin(zBeat) * 0.26;
      headRotX = 0.18;

      lShX = -1.35 + Math.sin(zBeat) * 0.22;
      lShZ = 0.28;
      lElX = -0.65;
      rShX = -1.35 - Math.sin(zBeat) * 0.22;
      rShZ = -0.28;
      rElX = -0.65;

      lHipX = Math.sin(zBeat) * 0.28;
      lKneeX = 0.2 + Math.max(0, Math.sin(zBeat)) * 0.28;
      rHipX = -Math.sin(zBeat) * 0.28;
      rKneeX = 0.2 + Math.max(0, -Math.sin(zBeat)) * 0.28;
    } else if (mode === "toeStand") {
      // Billie Jean tip-toe freeze
      pivotPosY = 0.12;
      lAnkleX = 0.78;
      rAnkleX = 0.78;
      headRotX = -0.14;
      lShX = -1.25;
      lShZ = -0.28;
      lElX = -1.35;
      rShX = -2.48;
      rShZ = -0.28;
      rElX = -0.15;
    } else if (mode === "dodge") {
      // Cheeky dodge sidestep
      pivotPosX = Math.sin(t * 14) * 0.36;
      pivotRotZ = -pivotPosX * 0.55;
      pivotRotY = Math.sin(t * 14) * 0.48;
      lShX = -1.25;
      lElX = -1.3;
      rShX = -0.65;
      rShZ = -0.5;
      rElX = -0.45;
    } else if (mode === "pullUp") {
      // 3-phase "Pull Modal From the Floor + 360° Spin + Showcase Pose"
      const pe = pullElapsedRef.current;

      if (pe < 0.34) {
        // Phase 1: Deep crouch & grab glowing floor
        pelvisY = 0.62;
        lHipX = -0.55;
        rHipX = -0.55;
        lKneeX = 0.98;
        rKneeX = 0.98;
        lAnkleX = -0.25;
        rAnkleX = -0.25;
        torsoRotX = 0.58;
        headRotX = -0.25;
        lShX = -1.15;
        rShX = -1.15;
        lShZ = 0.14;
        rShZ = -0.14;
        lElX = -0.15;
        rElX = -0.15;
      } else if (pe < 0.82) {
        // Phase 2: Explosive upward pull onto tip-toes!
        pivotPosY = 0.14;
        pelvisY = 0.96;
        lAnkleX = 0.62;
        rAnkleX = 0.62;
        lKneeX = 0.02;
        rKneeX = 0.02;
        torsoRotX = -0.14;
        headRotX = -0.16;
        lShX = -2.65;
        rShX = -2.65;
        lShZ = 0.22;
        rShZ = -0.22;
        lElX = -0.2;
        rElX = -0.2;
      } else if (pe < 1.32) {
        // Phase 3a: Celebratory 360° spin!
        pivot.rotation.y += dt * 13.5;
        pivotRotY = pivot.rotation.y;
        pelvisY = 0.98;
        lShX = -0.95;
        lShZ = 0.35;
        lElX = -1.1;
        rShX = -0.95;
        rShZ = -0.35;
        rElX = -1.1;
        rHipX = -0.24;
        rKneeX = 0.44;
      } else {
        // Phase 3b: Iconic showcase freeze pointing up at the summoned modal
        pelvisY = 0.96;
        torsoRotY = -0.18;
        headRotX = -0.12;
        headRotY = gazeY * 0.4;
        lShX = -1.35;
        lShZ = -0.28;
        lElX = -1.4;
        rShX = -2.5;
        rShZ = -0.3;
        rElX = -0.15;
        rHipX = -0.1;
        rKneeX = 0.16;
      }
    }

    const rate = 11 * dt;
    pivot.position.x = THREE.MathUtils.lerp(pivot.position.x, pivotPosX, rate);
    pivot.position.y = THREE.MathUtils.lerp(pivot.position.y, pivotPosY, rate);
    pivot.rotation.x = THREE.MathUtils.lerp(pivot.rotation.x, pivotRotX, rate);
    if (mode !== "spin" && !(mode === "pullUp" && pullElapsedRef.current >= 0.82 && pullElapsedRef.current < 1.32)) {
      const normalizedY = ((pivot.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
      pivot.rotation.y = THREE.MathUtils.lerp(normalizedY, pivotRotY, rate);
    }
    pivot.rotation.z = THREE.MathUtils.lerp(pivot.rotation.z, pivotRotZ, rate);

    pelvis.position.y = THREE.MathUtils.lerp(pelvis.position.y, pelvisY, rate);
    torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, torsoRotX, rate);
    torso.rotation.y = THREE.MathUtils.lerp(torso.rotation.y, torsoRotY, rate);
    torso.rotation.z = THREE.MathUtils.lerp(torso.rotation.z, torsoRotZ, rate);

    head.rotation.x = THREE.MathUtils.lerp(head.rotation.x, headRotX, rate);
    head.rotation.y = THREE.MathUtils.lerp(head.rotation.y, headRotY, rate);
    head.rotation.z = THREE.MathUtils.lerp(head.rotation.z, headRotZ, rate);
    fedora.rotation.x = THREE.MathUtils.lerp(fedora.rotation.x, fedoraRotX, rate);
    fedora.rotation.z = THREE.MathUtils.lerp(fedora.rotation.z, fedoraRotZ, rate);

    lSh.rotation.x = THREE.MathUtils.lerp(lSh.rotation.x, lShX, rate);
    lSh.rotation.z = THREE.MathUtils.lerp(lSh.rotation.z, lShZ, rate);
    lEl.rotation.x = THREE.MathUtils.lerp(lEl.rotation.x, lElX, rate);

    rSh.rotation.x = THREE.MathUtils.lerp(rSh.rotation.x, rShX, rate);
    rSh.rotation.z = THREE.MathUtils.lerp(rSh.rotation.z, rShZ, rate);
    rEl.rotation.x = THREE.MathUtils.lerp(rEl.rotation.x, rElX, rate);

    lHip.rotation.x = THREE.MathUtils.lerp(lHip.rotation.x, lHipX, rate);
    lHip.rotation.z = THREE.MathUtils.lerp(lHip.rotation.z, lHipZ, rate);
    lKnee.rotation.x = THREE.MathUtils.lerp(lKnee.rotation.x, lKneeX, rate);
    lAnkle.rotation.x = THREE.MathUtils.lerp(lAnkle.rotation.x, lAnkleX, rate);

    rHip.rotation.x = THREE.MathUtils.lerp(rHip.rotation.x, rHipX, rate);
    rHip.rotation.z = THREE.MathUtils.lerp(rHip.rotation.z, rHipZ, rate);
    rKnee.rotation.x = THREE.MathUtils.lerp(rKnee.rotation.x, rKneeX, rate);
    rAnkle.rotation.x = THREE.MathUtils.lerp(rAnkle.rotation.x, rAnkleX, rate);

    // Sparkle halo around white glove
    if (rightGloveRingRef.current) {
      rightGloveRingRef.current.rotation.z += dt * 3.5;
      const glowScale =
        mode === "gloveWave" || mode === "dance" || mode === "toeStand"
          ? 1.3 + Math.sin(t * 10) * 0.15
          : 0.85;
      rightGloveRingRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rightGloveRingRef.current.scale.x, glowScale, rate)
      );
    }

    // Track spotlight beam & dust to MJ's real world X position
    if (beamGroupRef.current) {
      beamGroupRef.current.position.x = stageRoot.position.x;
    }
    if (beamMatRef.current) {
      beamMatRef.current.color.set(
        mode === "thriller" ? "#fb7185" : mode === "lean" ? "#ffffff" : "#f5c542"
      );
      beamMatRef.current.opacity =
        mode === "dance" ||
        mode === "toeStand" ||
        mode === "gloveWave" ||
        mode === "spin" ||
        mode === "pullUp"
          ? 0.76
          : 0.45;
    }
    if (pullRingRef.current) {
      const pe = pullElapsedRef.current;
      const showRing = mode === "pullUp" && pe >= 0.28 && pe <= 1.25;
      pullRingRef.current.visible = showRing;
      if (showRing) {
        const progress = THREE.MathUtils.clamp((pe - 0.28) / 0.72, 0, 1);
        pullRingRef.current.position.x = stageRoot.position.x;
        pullRingRef.current.position.y = THREE.MathUtils.lerp(0.08, 2.65, progress);
        const ringScale = 0.65 + progress * 1.45;
        pullRingRef.current.scale.set(ringScale, ringScale, 1);
        const ringMat = pullRingRef.current.material as THREE.MeshBasicMaterial;
        ringMat.opacity = (1 - progress) * 0.85;
      }
    }
    if (spotLightRef.current) {
      spotLightRef.current.position.x = stageRoot.position.x + Math.sin(t * 2) * 0.4;
      spotLightRef.current.color.set(
        mode === "thriller" ? "#e11d48" : mode === "lean" ? "#fffbeb" : "#f5c542"
      );
    }
    if (dustPointsRef.current) {
      dustPointsRef.current.rotation.y += dt * 0.25;
      dustPointsRef.current.position.x = stageRoot.position.x;
    }

    // Illuminate full-width 3D Billie Jean runway tiles right under MJ's loafers!
    const mjWorldX = stageRoot.position.x + pivot.position.x;
    const isBeatMode =
      mode === "dance" ||
      mode === "spin" ||
      mode === "toeStand" ||
      mode === "thriller" ||
      mode === "pullUp";
    tileRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const tile = runwayTiles[idx];
      if (!tile) return;
      const dist = Math.hypot(tile.x - mjWorldX, tile.z);
      const mat = mesh.material as THREE.MeshStandardMaterial;

      let targetEmissive = 0.04;
      if (dist < 0.75) {
        targetEmissive = mode === "impatient"
          ? 0.4 + Math.abs(Math.sin(t * 13)) * 0.75
          : 0.92;
      } else if (dist < 1.55) {
        targetEmissive = isBeatMode
          ? 0.45 + Math.max(0, Math.sin(t * 9 + idx)) * 0.55
          : 0.28;
      } else if (isBeatMode && Math.sin(t * 8 + idx * 1.4) > 0.65) {
        targetEmissive = 0.52;
      }

      mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, targetEmissive, 12 * dt);
      mat.emissive.set(
        mode === "thriller" ? "#e11d48" : dist < 0.65 && mode === "toeStand" ? "#fffbeb" : "#f5c542"
      );
    });
  });

  const handleHatClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    triggerHatTip();
  };

  const handleGloveClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    triggerGloveWave();
  };

  const handleBodyClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    triggerQuickDance();
  };

  return (
    <group position={[0, -0.96, 0]}>
      {/* Concert Stage Lighting */}
      <ambientLight intensity={0.62} />
      <directionalLight
        position={[3, 6, 4.5]}
        intensity={1.9}
        color="#fffbeb"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight ref={spotLightRef} position={[0, 3.6, 1.8]} intensity={4.2} color="#f5c542" />
      <pointLight position={[-3.2, 1.8, -1.8]} intensity={1.9} color="#e11d48" />
      <pointLight position={[3.2, 1.8, -1.8]} intensity={1.6} color="#c026d3" />

      {/* Volumetric Spotlight Cone & Floating Golden Dust */}
      <group ref={beamGroupRef} position={[1.89, 0, 0]}>
        {beamTexture && (
          <mesh position={[0, 1.85, 0]}>
            <coneGeometry args={[1.35, 3.8, 32, 1, true]} />
            <meshBasicMaterial
              ref={beamMatRef}
              map={beamTexture}
              color="#f5c542"
              transparent
              opacity={0.48}
              depthWrite={false}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        )}
      </group>

      <points ref={dustPointsRef} geometry={dustGeo} position={[1.89, 0, 0]}>
        <pointsMaterial
          color="#fde68a"
          size={0.045}
          transparent
          opacity={0.75}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Rising Golden Summon Energy Ring during Modal Pull-Up */}
      <mesh
        ref={pullRingRef}
        visible={false}
        position={[0, 0.1, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.75, 0.035, 12, 42]} />
        <meshBasicMaterial
          color="#fde68a"
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Full-Width 15x3 Billie Jean Light-Up Runway */}
      <group position={[0, -0.02, 0]}>
        {runwayTiles.map((tile, idx) => (
          <mesh
            key={`${tile.x.toFixed(2)}-${tile.z.toFixed(2)}`}
            ref={(el) => {
              tileRefs.current[idx] = el;
            }}
            position={[tile.x, 0, tile.z]}
            receiveShadow
          >
            <boxGeometry args={[TILE_PITCH - 0.06, 0.04, TILE_PITCH - 0.06]} />
            <meshStandardMaterial
              color="#110e1b"
              emissive="#f5c542"
              emissiveIntensity={0.05}
              metalness={0.55}
              roughness={0.28}
            />
          </mesh>
        ))}
      </group>

      {/* Moving Character Stage Root */}
      <group ref={stageRootRef} position={[1.89, 0, 0]}>
        {/* Ankle-level pivot for Smooth Criminal 45-degree Lean */}
        <group ref={pivotRef} position={[0, 0, 0]}>
          {/* LEFT LEG (Hip at y=0.94) */}
          <group
            ref={leftHipRef}
            position={[-0.125, 0.94, 0]}
            onClick={handleBodyClick}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredPart("body");
            }}
            onPointerOut={() => setHoveredPart("none")}
          >
            {/* Thigh */}
            <mesh position={[0, -0.21, 0]} castShadow>
              <capsuleGeometry args={[0.078, 0.28, 8, 14]} />
              <meshStandardMaterial color="#09090c" roughness={0.5} metalness={0.2} />
            </mesh>
            {/* Knee Joint */}
            <group ref={leftKneeRef} position={[0, -0.43, 0]}>
              {/* Slim High-Water Shin */}
              <mesh position={[0, -0.18, 0]} castShadow>
                <capsuleGeometry args={[0.064, 0.24, 8, 14]} />
                <meshStandardMaterial color="#09090c" roughness={0.5} metalness={0.2} />
              </mesh>
              {/* Iconic Bright White Glitter Sock */}
              <mesh position={[0, -0.37, 0]} castShadow>
                <cylinderGeometry args={[0.056, 0.052, 0.14, 14]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive="#fffbeb"
                  emissiveIntensity={0.32}
                  roughness={0.25}
                />
              </mesh>
              {/* Polished Black Loafer */}
              <group ref={leftAnkleRef} position={[0, -0.46, 0.02]}>
                <mesh position={[0, -0.01, -0.04]} castShadow>
                  <boxGeometry args={[0.105, 0.07, 0.1]} />
                  <meshStandardMaterial color="#050507" metalness={0.85} roughness={0.15} />
                </mesh>
                <mesh position={[0, -0.015, 0.065]} castShadow>
                  <boxGeometry args={[0.11, 0.058, 0.16]} />
                  <meshStandardMaterial color="#050507" metalness={0.9} roughness={0.12} />
                </mesh>
              </group>
            </group>
          </group>

          {/* RIGHT LEG (Hip at y=0.94) */}
          <group
            ref={rightHipRef}
            position={[0.125, 0.94, 0]}
            onClick={handleBodyClick}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredPart("body");
            }}
            onPointerOut={() => setHoveredPart("none")}
          >
            {/* Thigh */}
            <mesh position={[0, -0.21, 0]} castShadow>
              <capsuleGeometry args={[0.078, 0.28, 8, 14]} />
              <meshStandardMaterial color="#09090c" roughness={0.5} metalness={0.2} />
            </mesh>
            {/* Knee Joint */}
            <group ref={rightKneeRef} position={[0, -0.43, 0]}>
              {/* Slim High-Water Shin */}
              <mesh position={[0, -0.18, 0]} castShadow>
                <capsuleGeometry args={[0.064, 0.24, 8, 14]} />
                <meshStandardMaterial color="#09090c" roughness={0.5} metalness={0.2} />
              </mesh>
              {/* Iconic Bright White Glitter Sock */}
              <mesh position={[0, -0.37, 0]} castShadow>
                <cylinderGeometry args={[0.056, 0.052, 0.14, 14]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive="#fffbeb"
                  emissiveIntensity={0.32}
                  roughness={0.25}
                />
              </mesh>
              {/* Polished Black Loafer */}
              <group ref={rightAnkleRef} position={[0, -0.46, 0.02]}>
                <mesh position={[0, -0.01, -0.04]} castShadow>
                  <boxGeometry args={[0.105, 0.07, 0.1]} />
                  <meshStandardMaterial color="#050507" metalness={0.85} roughness={0.15} />
                </mesh>
                <mesh position={[0, -0.015, 0.065]} castShadow>
                  <boxGeometry args={[0.11, 0.058, 0.16]} />
                  <meshStandardMaterial color="#050507" metalness={0.9} roughness={0.12} />
                </mesh>
              </group>
            </group>
          </group>

          {/* PELVIS & UPPER BODY */}
          <group ref={pelvisRef} position={[0, 0.94, 0]}>
            {/* Tailored Waist / Gold Belt */}
            <mesh position={[0, 0.03, 0]} castShadow>
              <cylinderGeometry args={[0.185, 0.17, 0.14, 16]} />
              <meshStandardMaterial color="#09090c" roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.02, 0.155]}>
              <boxGeometry args={[0.1, 0.055, 0.03]} />
              <meshStandardMaterial
                color="#f5c542"
                metalness={0.9}
                roughness={0.15}
                emissive="#f5c542"
                emissiveIntensity={0.28}
              />
            </mesh>

            {/* TORSO (Sequin Billie Jean Jacket) */}
            <group ref={torsoRef} position={[0, 0.08, 0]}>
              <mesh
                position={[0, 0.3, 0]}
                castShadow
                onClick={handleBodyClick}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredPart("body");
                }}
                onPointerOut={() => setHoveredPart("none")}
              >
                <cylinderGeometry args={[0.23, 0.175, 0.58, 18]} />
                <meshStandardMaterial
                  color="#12111a"
                  metalness={0.72}
                  roughness={0.26}
                />
              </mesh>

              {/* Crisp White V-Neck Shirt */}
              <mesh position={[0, 0.36, 0.145]}>
                <boxGeometry args={[0.1, 0.42, 0.05]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive="#fffbeb"
                  emissiveIntensity={0.2}
                />
              </mesh>

              {/* Gold Sequin Lapels & Shoulder Epaulettes */}
              <mesh position={[-0.085, 0.38, 0.16]} rotation={[0, 0, -0.22]}>
                <boxGeometry args={[0.045, 0.34, 0.03]} />
                <meshStandardMaterial color="#f5c542" metalness={0.88} roughness={0.18} />
              </mesh>
              <mesh position={[0.085, 0.38, 0.16]} rotation={[0, 0, 0.22]}>
                <boxGeometry args={[0.045, 0.34, 0.03]} />
                <meshStandardMaterial color="#f5c542" metalness={0.88} roughness={0.18} />
              </mesh>
              <mesh position={[-0.22, 0.58, 0]} rotation={[0, 0, 0.18]}>
                <boxGeometry args={[0.13, 0.035, 0.15]} />
                <meshStandardMaterial
                  color="#f5c542"
                  metalness={0.9}
                  roughness={0.18}
                  emissive="#f5c542"
                  emissiveIntensity={0.18}
                />
              </mesh>
              <mesh position={[0.22, 0.58, 0]} rotation={[0, 0, -0.18]}>
                <boxGeometry args={[0.13, 0.035, 0.15]} />
                <meshStandardMaterial
                  color="#f5c542"
                  metalness={0.9}
                  roughness={0.18}
                  emissive="#f5c542"
                  emissiveIntensity={0.18}
                />
              </mesh>

              {/* Jacket Sequin Crystal Studs */}
              {sequinStuds.map((pos, idx) => (
                <mesh key={idx} position={pos}>
                  <sphereGeometry args={[0.012, 8, 8]} />
                  <meshStandardMaterial
                    color="#fffbeb"
                    emissive="#f5c542"
                    emissiveIntensity={0.45}
                    metalness={0.9}
                    roughness={0.1}
                  />
                </mesh>
              ))}

              {/* LEFT ARM (Shoulder -> Elbow -> Hand) */}
              <group ref={leftShoulderRef} position={[-0.27, 0.54, 0]}>
                <mesh position={[0, -0.14, 0]} castShadow>
                  <capsuleGeometry args={[0.056, 0.2, 8, 12]} />
                  <meshStandardMaterial color="#12111a" metalness={0.65} roughness={0.3} />
                </mesh>
                <group ref={leftElbowRef} position={[0, -0.28, 0]}>
                  <mesh position={[0, -0.13, 0]} castShadow>
                    <capsuleGeometry args={[0.048, 0.19, 8, 12]} />
                    <meshStandardMaterial color="#12111a" metalness={0.65} roughness={0.3} />
                  </mesh>
                  {/* Gold Jacket Cuff */}
                  <mesh position={[0, -0.24, 0]}>
                    <cylinderGeometry args={[0.052, 0.052, 0.04, 12]} />
                    <meshStandardMaterial color="#f5c542" metalness={0.88} roughness={0.2} />
                  </mesh>
                  {/* Sculpted Bare Left Hand */}
                  <mesh position={[0, -0.29, 0]}>
                    <sphereGeometry args={[0.055, 12, 12]} />
                    <meshStandardMaterial color="#d29c6e" roughness={0.55} />
                  </mesh>
                </group>
              </group>

              {/* RIGHT ARM + CLICKABLE GLOWING WHITE SEQUIN GLOVE */}
              <group ref={rightShoulderRef} position={[0.27, 0.54, 0]}>
                <mesh position={[0, -0.14, 0]} castShadow>
                  <capsuleGeometry args={[0.056, 0.2, 8, 12]} />
                  <meshStandardMaterial color="#12111a" metalness={0.65} roughness={0.3} />
                </mesh>
                <group ref={rightElbowRef} position={[0, -0.28, 0]}>
                  <mesh position={[0, -0.13, 0]} castShadow>
                    <capsuleGeometry args={[0.048, 0.19, 8, 12]} />
                    <meshStandardMaterial color="#12111a" metalness={0.65} roughness={0.3} />
                  </mesh>
                  {/* Iconic Glowing White Sequin Glove (Interactive!) */}
                  <group
                    position={[0, -0.28, 0]}
                    onClick={handleGloveClick}
                    onPointerOver={(e) => {
                      e.stopPropagation();
                      setHoveredPart("glove");
                    }}
                    onPointerOut={() => setHoveredPart("none")}
                  >
                    {/* Wrist Band */}
                    <mesh position={[0, 0.035, 0]}>
                      <cylinderGeometry args={[0.055, 0.055, 0.05, 14]} />
                      <meshStandardMaterial
                        color="#ffffff"
                        emissive="#ffffff"
                        emissiveIntensity={0.45}
                        metalness={0.7}
                        roughness={0.18}
                      />
                    </mesh>
                    {/* Palm */}
                    <mesh position={[0, -0.02, 0]}>
                      <boxGeometry args={[0.085, 0.085, 0.055]} />
                      <meshStandardMaterial
                        color="#ffffff"
                        emissive="#fffbeb"
                        emissiveIntensity={0.65}
                        metalness={0.75}
                        roughness={0.15}
                      />
                    </mesh>
                    {/* Fingers */}
                    {[-0.028, -0.009, 0.01, 0.029].map((fx, i) => (
                      <mesh key={i} position={[fx, -0.08, 0]}>
                        <capsuleGeometry args={[0.01, 0.038, 4, 8]} />
                        <meshStandardMaterial
                          color="#ffffff"
                          emissive="#ffffff"
                          emissiveIntensity={0.7}
                        />
                      </mesh>
                    ))}
                    {/* Orbiting Sparkle Ring */}
                    <mesh ref={rightGloveRingRef} rotation={[Math.PI / 2.4, 0, 0]}>
                      <torusGeometry args={[0.11, 0.006, 8, 28]} />
                      <meshBasicMaterial color="#fde68a" transparent opacity={0.72} />
                    </mesh>
                  </group>
                </group>
              </group>

              {/* NECK & SCULPTED HEAD + AVIATORS + CURLS + CLICKABLE FEDORA */}
              <group ref={neckRef} position={[0, 0.61, 0]}>
                <mesh position={[0, 0.04, 0]}>
                  <cylinderGeometry args={[0.056, 0.064, 0.11, 14]} />
                  <meshStandardMaterial color="#d29c6e" roughness={0.55} />
                </mesh>

                <group ref={headRef} position={[0, 0.16, 0]}>
                  {/* Cranium */}
                  <mesh position={[0, 0.02, 0]} scale={[0.92, 1.1, 0.96]} castShadow>
                    <sphereGeometry args={[0.155, 22, 22]} />
                    <meshStandardMaterial color="#d29c6e" roughness={0.5} />
                  </mesh>
                  {/* Sculpted Jawline & Chin */}
                  <mesh position={[0, -0.06, 0.04]}>
                    <boxGeometry args={[0.14, 0.09, 0.14]} />
                    <meshStandardMaterial color="#cf9769" roughness={0.5} />
                  </mesh>
                  {/* Nose Bridge */}
                  <mesh position={[0, 0.01, 0.15]} rotation={[0.18, 0, 0]}>
                    <boxGeometry args={[0.032, 0.07, 0.045]} />
                    <meshStandardMaterial color="#cf9769" roughness={0.5} />
                  </mesh>

                  {/* Iconic Dark Aviator Sunglasses with Gold Frame */}
                  <group position={[0, 0.042, 0.138]}>
                    {/* Gold Bridge */}
                    <mesh position={[0, 0.012, 0]}>
                      <boxGeometry args={[0.21, 0.012, 0.015]} />
                      <meshStandardMaterial color="#f5c542" metalness={0.95} roughness={0.1} />
                    </mesh>
                    {/* Left & Right Lenses */}
                    <mesh position={[-0.055, -0.005, 0.004]} rotation={[0, 0.1, 0]}>
                      <boxGeometry args={[0.088, 0.056, 0.014]} />
                      <meshStandardMaterial color="#050507" metalness={0.95} roughness={0.05} />
                    </mesh>
                    <mesh position={[0.055, -0.005, 0.004]} rotation={[0, -0.1, 0]}>
                      <boxGeometry args={[0.088, 0.056, 0.014]} />
                      <meshStandardMaterial color="#050507" metalness={0.95} roughness={0.05} />
                    </mesh>
                  </group>

                  {/* Layered Curly Hair + Signature Forehead Curl */}
                  <group>
                    <mesh position={[0, 0.03, -0.075]} scale={[1.05, 1.05, 0.85]}>
                      <sphereGeometry args={[0.158, 18, 18]} />
                      <meshStandardMaterial color="#09090d" roughness={0.75} />
                    </mesh>
                    {[-0.12, -0.06, 0, 0.06, 0.12].map((hx, idx) => (
                      <mesh key={idx} position={[hx, -0.08, -0.11]}>
                        <sphereGeometry args={[0.052, 10, 10]} />
                        <meshStandardMaterial color="#09090d" roughness={0.78} />
                      </mesh>
                    ))}
                    {/* Signature Forehead Jheri Curl */}
                    <mesh position={[0.025, 0.095, 0.142]} rotation={[0.2, 0, -0.45]}>
                      <torusGeometry args={[0.034, 0.01, 8, 16, Math.PI * 1.15]} />
                      <meshStandardMaterial color="#09090d" roughness={0.6} />
                    </mesh>
                  </group>

                  {/* Iconic Tilted Black Fedora Hat (Clickable!) */}
                  <group
                    ref={fedoraRef}
                    position={[0, 0.14, 0.01]}
                    rotation={[0.16, 0, -0.09]}
                    onClick={handleHatClick}
                    onPointerOver={(e) => {
                      e.stopPropagation();
                      setHoveredPart("hat");
                    }}
                    onPointerOut={() => setHoveredPart("none")}
                  >
                    {/* Brim */}
                    <mesh position={[0, 0, 0]} castShadow>
                      <cylinderGeometry args={[0.31, 0.33, 0.022, 28]} />
                      <meshStandardMaterial color="#0b0b10" roughness={0.45} metalness={0.2} />
                    </mesh>
                    {/* Crown */}
                    <mesh position={[0, 0.105, 0]} castShadow>
                      <cylinderGeometry args={[0.145, 0.175, 0.19, 24]} />
                      <meshStandardMaterial color="#0b0b10" roughness={0.45} metalness={0.2} />
                    </mesh>
                    {/* Gold / Ivory Satin Band */}
                    <mesh position={[0, 0.028, 0]}>
                      <cylinderGeometry args={[0.178, 0.18, 0.032, 24]} />
                      <meshStandardMaterial
                        color="#f5c542"
                        metalness={0.85}
                        roughness={0.2}
                        emissive="#f5c542"
                        emissiveIntensity={0.22}
                      />
                    </mesh>
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
