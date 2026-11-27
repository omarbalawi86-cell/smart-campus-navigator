'use client';

import React, { useMemo, useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  OrbitControls,
  Html,
  RoundedBox,
  ContactShadows,
} from '@react-three/drei';
import { BUILDINGS, CAMPUS_NODES, CAMPUS_EDGES } from '@/lib/data';
import type {
  Building,
  CameraPresetKey,
  CampusAtmosphere,
  Classroom,
} from '@/lib/types';

export type { CameraPresetKey };
import { useCampus } from '@/lib/i18n';

interface ArchitecturalProps {
  building: Building;
  baseColor: string;
  trimColor: string;
  glassColor: string;
  accentColor: string;
  isSelected: boolean;
  isHovered: boolean;
  isNight: boolean;
  isCutaway: boolean;
}

/**
 * Custom architectural silhouettes modeled after Yarmouk University's 22 real-world
 * faculties, gates, and landmarks (Irbid, Jordan), with translucent 3D Cutaway support.
 */
function RealisticBuildingGeometry({
  building,
  baseColor,
  trimColor,
  glassColor,
  accentColor,
  isSelected,
  isHovered,
  isNight,
  isCutaway,
}: ArchitecturalProps) {
  const emissive = isSelected || isHovered ? accentColor : '#000000';
  const emissiveIntensity = isSelected ? 0.34 : isHovered ? 0.16 : 0;

  const wallMat = (
    <meshStandardMaterial
      color={baseColor}
      roughness={0.55}
      metalness={0.12}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity}
      transparent={isCutaway}
      opacity={isCutaway ? 0.14 : 1}
      depthWrite={!isCutaway}
    />
  );

  const trimMat = (
    <meshStandardMaterial
      color={trimColor}
      roughness={0.35}
      metalness={0.25}
      emissive={emissive}
      emissiveIntensity={emissiveIntensity * 0.8}
      transparent={isCutaway}
      opacity={isCutaway ? 0.18 : 1}
      depthWrite={!isCutaway}
    />
  );

  const glassMat = (
    <meshPhysicalMaterial
      color={glassColor}
      roughness={0.12}
      metalness={0.65}
      emissive={isNight ? '#38BDF8' : accentColor}
      emissiveIntensity={isSelected ? 0.55 : isNight ? 0.35 : 0.12}
      transparent={isCutaway}
      opacity={isCutaway ? 0.22 : 1}
      depthWrite={!isCutaway}
    />
  );

  switch (building.id) {
    case 'west-gate':
      return (
        <group>
          <RoundedBox args={[2.2, 4.2, 1.8]} radius={0.15} position={[0, 2.1, -2.2]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[2.2, 4.2, 1.8]} radius={0.15} position={[0, 2.1, 2.2]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[1.8, 2.4, 1.1]} radius={0.12} position={[0.4, 1.2, 0]} castShadow>
            {trimMat}
          </RoundedBox>
          <RoundedBox args={[2.6, 0.75, 6.8]} radius={0.15} position={[0, 4.45, 0]} castShadow>
            {trimMat}
          </RoundedBox>
          <mesh position={[0, 4.9, 0]}>
            <boxGeometry args={[2.2, 0.22, 6.2]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.45} />
          </mesh>
        </group>
      );

    case 'east-gate':
      return (
        <group>
          <RoundedBox args={[2.0, 4.0, 1.7]} radius={0.15} position={[0, 2.0, -2.0]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[2.0, 4.0, 1.7]} radius={0.15} position={[0, 2.0, 2.0]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[2.4, 0.7, 6.2]} radius={0.15} position={[0, 4.25, 0]} castShadow>
            {trimMat}
          </RoundedBox>
          <mesh position={[0, 4.68, 0]}>
            <boxGeometry args={[2.0, 0.2, 5.6]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.45} />
          </mesh>
        </group>
      );

    case 'north-gate':
    case 'south-gate':
      return (
        <group>
          <RoundedBox args={[1.5, 3.6, 2.0]} radius={0.12} position={[-2.0, 1.8, 0]} castShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[1.5, 3.6, 2.0]} radius={0.12} position={[2.0, 1.8, 0]} castShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[5.8, 0.65, 2.3]} radius={0.12} position={[0, 3.85, 0]} castShadow>
            {trimMat}
          </RoundedBox>
          <mesh position={[0, 4.22, 0]}>
            <boxGeometry args={[5.2, 0.16, 1.8]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.4} />
          </mesh>
        </group>
      );

    case 'university-mosque':
      return (
        <group>
          <mesh position={[0, 0.2, 0]} receiveShadow>
            <boxGeometry args={[7.4, 0.4, 7.4]} />
            {trimMat}
          </mesh>
          <mesh position={[0, 2.1, 0.3]} rotation={[0, Math.PI / 8, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[3.1, 3.3, 3.6, 8]} />
            {wallMat}
          </mesh>
          <mesh position={[0, 4.15, 0.3]} castShadow>
            <cylinderGeometry args={[1.85, 2.0, 0.65, 24]} />
            {trimMat}
          </mesh>
          <mesh position={[0, 4.5, 0.3]} castShadow>
            <sphereGeometry args={[1.85, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial
              color="#10B981"
              roughness={0.25}
              metalness={0.45}
              emissive="#10B981"
              emissiveIntensity={isSelected || isNight ? 0.45 : 0.18}
              transparent={isCutaway}
              opacity={isCutaway ? 0.2 : 1}
            />
          </mesh>
          <mesh position={[2.8, 4.4, -2.5]} castShadow>
            <cylinderGeometry args={[0.32, 0.44, 8.6, 12]} />
            {wallMat}
          </mesh>
          <mesh position={[2.8, 6.8, -2.5]}>
            <cylinderGeometry args={[0.56, 0.56, 0.24, 12]} />
            {trimMat}
          </mesh>
          <mesh position={[2.8, 9.2, -2.5]} castShadow>
            <coneGeometry args={[0.36, 1.3, 12]} />
            <meshStandardMaterial color="#F59E0B" metalness={0.6} roughness={0.25} />
          </mesh>
        </group>
      );

    case 'sharia-faculty':
      return (
        <group>
          <RoundedBox args={[7.6, 4.6, 2.6]} radius={0.16} position={[0, 2.3, -1.8]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[2.5, 4.6, 3.8]} radius={0.16} position={[-2.55, 2.3, 1.2]} castShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[2.5, 4.6, 3.8]} radius={0.16} position={[2.55, 2.3, 1.2]} castShadow>
            {wallMat}
          </RoundedBox>
          <mesh position={[0, 4.7, -1.8]} castShadow>
            <sphereGeometry args={[1.45, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial
              color="#0D9488"
              roughness={0.3}
              metalness={0.4}
              transparent={isCutaway}
              opacity={isCutaway ? 0.2 : 1}
            />
          </mesh>
        </group>
      );

    case 'arts-faculty':
      return (
        <group>
          <RoundedBox args={[8.0, 4.8, 2.2]} radius={0.16} position={[0, 2.4, -2.2]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[8.0, 4.8, 2.2]} radius={0.16} position={[0, 2.4, 2.2]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[2.2, 4.8, 2.4]} radius={0.16} position={[-2.9, 2.4, 0]} castShadow>
            {trimMat}
          </RoundedBox>
          <RoundedBox args={[2.2, 4.8, 2.4]} radius={0.16} position={[2.9, 2.4, 0]} castShadow>
            {trimMat}
          </RoundedBox>
          <mesh position={[0, 0.25, 0]} receiveShadow>
            <boxGeometry args={[3.4, 0.3, 2.2]} />
            <meshStandardMaterial color="#15803D" roughness={0.8} />
          </mesh>
        </group>
      );

    case 'library':
      return (
        <group>
          <RoundedBox args={[11.2, 0.55, 9.4]} radius={0.12} position={[0, 0.28, 0]} receiveShadow>
            {trimMat}
          </RoundedBox>
          <RoundedBox args={[10.2, 5.2, 2.8]} radius={0.18} position={[0, 3.1, -2.6]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[2.9, 5.2, 5.4]} radius={0.18} position={[-3.65, 3.1, 1.3]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[2.9, 5.2, 5.4]} radius={0.18} position={[3.65, 3.1, 1.3]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[4.4, 3.8, 4.4]} radius={0.15} position={[0, 2.4, 1.1]} castShadow>
            {glassMat}
          </RoundedBox>
          <mesh position={[0, 4.9, 1.1]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[2.7, 1.35, 4]} />
            {glassMat}
          </mesh>
          <mesh position={[0, 5.8, -2.6]}>
            <boxGeometry args={[10.4, 0.22, 3.0]} />
            {trimMat}
          </mesh>
        </group>
      );

    case 'archaeology-tourism':
      return (
        <group>
          <RoundedBox args={[8.4, 0.45, 6.6]} radius={0.12} position={[0, 0.22, 0]} receiveShadow>
            {trimMat}
          </RoundedBox>
          <RoundedBox args={[7.8, 4.4, 2.6]} radius={0.16} position={[0, 2.4, -1.7]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[3.4, 3.6, 2.6]} radius={0.16} position={[-2.2, 2.0, 1.5]} castShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[3.2, 4.0, 2.6]} radius={0.16} position={[2.3, 2.2, 1.5]} castShadow>
            {trimMat}
          </RoundedBox>
        </group>
      );

    case 'student-affairs':
      return (
        <group>
          <mesh position={[0, 0.16, 1.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[4.4, 28]} />
            {trimMat}
          </mesh>
          <RoundedBox args={[8.6, 4.4, 3.2]} radius={0.18} position={[0, 2.3, -1.3]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[3.2, 5.5, 3.8]} radius={0.2} position={[0, 2.85, -0.8]} castShadow>
            {glassMat}
          </RoundedBox>
          <RoundedBox args={[2.2, 3.5, 2.6]} radius={0.15} position={[-3.2, 1.85, 1.1]} castShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[2.2, 3.5, 2.6]} radius={0.15} position={[3.2, 1.85, 1.1]} castShadow>
            {wallMat}
          </RoundedBox>
        </group>
      );

    case 'law-faculty':
      return (
        <group>
          <RoundedBox args={[7.6, 5.0, 3.4]} radius={0.16} position={[0, 2.5, -1.0]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          {[-2.6, -1.55, -0.5, 0.5, 1.55, 2.6].map((cx, i) => (
            <mesh key={i} position={[cx, 2.2, 1.1]} castShadow>
              <cylinderGeometry args={[0.22, 0.26, 4.4, 12]} />
              {trimMat}
            </mesh>
          ))}
          <RoundedBox args={[6.4, 0.55, 1.2]} radius={0.1} position={[0, 4.65, 1.1]} castShadow>
            {trimMat}
          </RoundedBox>
          <mesh position={[0, 5.1, -1.0]} castShadow>
            <cylinderGeometry args={[1.6, 1.75, 0.8, 20]} />
            {glassMat}
          </mesh>
        </group>
      );

    case 'economics-faculty':
      return (
        <group>
          <RoundedBox args={[8.8, 5.2, 2.8]} radius={0.18} position={[0, 2.6, -1.9]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[3.2, 5.2, 3.8]} radius={0.18} position={[-2.8, 2.6, 1.4]} castShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[3.2, 5.2, 3.8]} radius={0.18} position={[2.8, 2.6, 1.4]} castShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[2.6, 4.0, 2.8]} radius={0.14} position={[0, 2.0, 0.8]} castShadow>
            {glassMat}
          </RoundedBox>
        </group>
      );

    case 'education-faculty':
      return (
        <group>
          <RoundedBox args={[2.6, 5.0, 6.4]} radius={0.16} position={[-2.6, 2.5, 0]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[5.4, 4.8, 1.8]} radius={0.14} position={[1.2, 2.4, -2.2]} castShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[4.8, 4.8, 1.6]} radius={0.14} position={[0.9, 2.4, 0]} castShadow>
            {trimMat}
          </RoundedBox>
          <RoundedBox args={[5.4, 4.8, 1.8]} radius={0.14} position={[1.2, 2.4, 2.2]} castShadow>
            {wallMat}
          </RoundedBox>
        </group>
      );

    case 'khwarizmi':
      return (
        <group>
          <RoundedBox args={[8.4, 5.1, 3.0]} radius={0.18} position={[0, 2.55, -2.0]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[3.2, 5.1, 4.6]} radius={0.18} position={[-2.6, 2.55, 1.4]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[2.6, 5.7, 2.6]} radius={0.18} position={[-1.4, 2.85, -0.8]} castShadow>
            {glassMat}
          </RoundedBox>
          {[-2.2, 0.2, 2.5].map((sx, idx) => (
            <mesh key={idx} position={[sx, 5.3, -2.0]} rotation={[0.25, 0, 0]}>
              <boxGeometry args={[1.8, 0.12, 1.6]} />
              <meshStandardMaterial
                color="#0EA5E9"
                metalness={0.75}
                roughness={0.18}
                transparent={isCutaway}
                opacity={isCutaway ? 0.2 : 1}
              />
            </mesh>
          ))}
        </group>
      );

    case 'it-faculty':
      return (
        <group>
          <RoundedBox args={[3.4, 6.6, 7.2]} radius={0.2} position={[-2.8, 3.3, 0]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[3.4, 6.6, 7.2]} radius={0.2} position={[2.8, 3.3, 0]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[2.8, 2.2, 2.4]} radius={0.14} position={[0, 4.1, -0.4]} castShadow>
            {glassMat}
          </RoundedBox>
          <mesh position={[-2.8, 3.4, 3.65]}>
            <boxGeometry args={[1.6, 5.4, 0.12]} />
            {glassMat}
          </mesh>
          <mesh position={[2.8, 3.4, 3.65]}>
            <boxGeometry args={[1.6, 5.4, 0.12]} />
            {glassMat}
          </mesh>
        </group>
      );

    case 'medical-complex':
      return (
        <group>
          <RoundedBox args={[9.8, 6.2, 3.0]} radius={0.2} position={[0, 3.1, -2.7]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[3.4, 5.6, 4.6]} radius={0.18} position={[-3.2, 2.8, 1.6]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[3.4, 5.6, 4.6]} radius={0.18} position={[3.2, 2.8, 1.6]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[3.2, 6.6, 3.8]} radius={0.2} position={[0, 3.3, 0.2]} castShadow>
            {glassMat}
          </RoundedBox>
          <mesh position={[0, 6.75, 0.2]}>
            <boxGeometry args={[1.5, 0.2, 0.45]} />
            <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0, 6.75, 0.2]}>
            <boxGeometry args={[0.45, 0.2, 1.5]} />
            <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.6} />
          </mesh>
        </group>
      );

    case 'english-village': {
      const pavilions: [number, number, number, number][] = [
        [-2.3, -1.8, 1.9, 3.5],
        [2.2, -1.7, 1.85, 3.4],
        [-2.1, 1.9, 1.95, 3.7],
        [2.3, 1.8, 1.85, 3.4],
      ];
      return (
        <group>
          <RoundedBox args={[8.8, 0.25, 7.8]} radius={0.2} position={[0, 0.12, 0]} receiveShadow>
            {trimMat}
          </RoundedBox>
          {pavilions.map(([px, pz, rad, ph], idx) => (
            <group key={idx} position={[px, 0, pz]}>
              <mesh position={[0, ph / 2, 0]} rotation={[0, Math.PI / 8, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[rad, rad * 1.05, ph, 8]} />
                {wallMat}
              </mesh>
              <mesh position={[0, ph + 0.55, 0]} rotation={[0, Math.PI / 8, 0]} castShadow>
                <coneGeometry args={[rad * 1.12, 1.15, 8]} />
                <meshStandardMaterial
                  color={idx === 2 ? accentColor : trimColor}
                  roughness={0.4}
                  metalness={0.2}
                  transparent={isCutaway}
                  opacity={isCutaway ? 0.2 : 1}
                />
              </mesh>
            </group>
          ))}
          <RoundedBox args={[3.4, 2.2, 3.4]} radius={0.14} position={[0, 1.2, 0]}>
            {glassMat}
          </RoundedBox>
        </group>
      );
    }

    case 'science-faculty':
      return (
        <group>
          <RoundedBox args={[8.8, 5.6, 2.6]} radius={0.18} position={[0, 2.8, -2.2]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[5.4, 5.2, 2.6]} radius={0.18} position={[-1.6, 2.6, 2.1]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[2.4, 4.6, 2.4]} radius={0.14} position={[-1.2, 2.3, 0]} castShadow>
            {glassMat}
          </RoundedBox>
          <mesh position={[2.8, 2.2, 1.8]} rotation={[0, -Math.PI / 4, 0]} castShadow>
            <cylinderGeometry args={[2.3, 1.9, 4.2, 16, 1, false, 0, Math.PI * 1.15]} />
            {trimMat}
          </mesh>
        </group>
      );

    case 'mass-comm':
      return (
        <group>
          <RoundedBox args={[7.6, 4.8, 3.4]} radius={0.18} position={[0, 2.4, -0.8]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[4.4, 3.8, 2.6]} radius={0.15} position={[-1.4, 1.9, 1.7]} castShadow>
            {glassMat}
          </RoundedBox>
          <mesh position={[2.4, 5.4, 1.4]} castShadow>
            <cylinderGeometry args={[0.12, 0.34, 6.2, 8]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[2.4, 8.6, 1.4]}>
            <sphereGeometry args={[0.24, 12, 12]} />
            <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={1.6} />
          </mesh>
          <mesh position={[1.2, 5.2, -1.2]} rotation={[0.5, 0.4, 0]}>
            <coneGeometry args={[0.75, 0.45, 16, 1, true]} />
            <meshStandardMaterial color="#F8FAFC" metalness={0.6} roughness={0.3} side={THREE.DoubleSide} />
          </mesh>
        </group>
      );

    case 'fine-arts':
      return (
        <group>
          <mesh position={[-1.8, 2.4, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[2.6, 2.75, 4.8, 24]} />
            {wallMat}
          </mesh>
          <mesh position={[-1.8, 5.05, 0]}>
            <cylinderGeometry args={[2.1, 2.5, 0.55, 24]} />
            {glassMat}
          </mesh>
          <RoundedBox args={[4.4, 4.2, 5.6]} radius={0.16} position={[2.0, 2.1, 0]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          {[-1.5, 0, 1.5].map((sz, i) => (
            <mesh key={i} position={[2.0, 4.45, sz]} rotation={[Math.PI / 6, 0, 0]}>
              <boxGeometry args={[4.0, 0.5, 0.95]} />
              {glassMat}
            </mesh>
          ))}
        </group>
      );

    case 'hijjawi':
      return (
        <group>
          <RoundedBox args={[3.2, 6.8, 8.8]} radius={0.2} position={[-3.8, 3.4, 0]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[3.2, 6.8, 8.8]} radius={0.2} position={[3.8, 3.4, 0]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[4.8, 5.8, 3.2]} radius={0.18} position={[0, 2.9, -0.4]} castShadow receiveShadow>
            {trimMat}
          </RoundedBox>
          <RoundedBox args={[4.4, 3.4, 2.8]} radius={0.14} position={[0, 1.7, 2.8]} castShadow>
            {wallMat}
          </RoundedBox>
          {[-1.2, 0, 1.2].map((sx, idx) => (
            <mesh key={idx} position={[sx, 3.7, 2.8]} rotation={[0, 0, Math.PI / 6]}>
              <boxGeometry args={[0.9, 0.55, 2.6]} />
              {glassMat}
            </mesh>
          ))}
          <mesh position={[-3.8, 7.0, 0]}>
            <boxGeometry args={[2.0, 0.14, 6.8]} />
            <meshStandardMaterial
              color="#0EA5E9"
              metalness={0.75}
              roughness={0.2}
              transparent={isCutaway}
              opacity={isCutaway ? 0.2 : 1}
            />
          </mesh>
        </group>
      );

    case 'sports-complex':
    default:
      return (
        <group>
          <RoundedBox args={[14.4, 0.4, 10.4]} radius={0.2} position={[0, 0.2, 0]} receiveShadow>
            {trimMat}
          </RoundedBox>
          <mesh position={[-2.2, 0.45, 0]} scale={[1.38, 1, 0.92]} receiveShadow>
            <cylinderGeometry args={[3.5, 3.5, 0.16, 36]} />
            <meshStandardMaterial color="#C2410C" roughness={0.65} />
          </mesh>
          <mesh position={[-2.2, 0.55, 0]} receiveShadow>
            <boxGeometry args={[6.4, 0.12, 3.8]} />
            <meshStandardMaterial color="#15803D" roughness={0.5} />
          </mesh>
          <mesh position={[-2.2, 0.62, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.62, 0.72, 24]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
          <RoundedBox args={[6.6, 2.1, 1.3]} radius={0.12} position={[-2.2, 1.25, -3.6]} castShadow>
            {wallMat}
          </RoundedBox>
          <RoundedBox args={[6.6, 1.7, 1.2]} radius={0.12} position={[-2.2, 1.05, 3.6]} castShadow>
            {wallMat}
          </RoundedBox>
          {[
            [-6.4, -4.3],
            [2.0, -4.3],
            [-6.4, 4.3],
            [2.0, 4.3],
          ].map(([fx, fz], idx) => (
            <group key={idx} position={[fx, 0, fz]}>
              <mesh position={[0, 3.2, 0]}>
                <cylinderGeometry args={[0.08, 0.14, 6.4, 8]} />
                <meshStandardMaterial color="#94A3B8" metalness={0.7} />
              </mesh>
              <mesh position={[0, 6.4, 0]}>
                <boxGeometry args={[0.7, 0.35, 0.35]} />
                <meshStandardMaterial
                  color="#F8FAFC"
                  emissive="#FEF08A"
                  emissiveIntensity={isNight ? 1.8 : 0.35}
                />
              </mesh>
            </group>
          ))}
          <RoundedBox args={[4.2, 4.2, 7.6]} radius={0.25} position={[4.7, 2.2, 0]} castShadow receiveShadow>
            {wallMat}
          </RoundedBox>
          <mesh position={[4.7, 4.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.6, 1.6, 7.2, 18, 1, false, 0, Math.PI]} />
            {glassMat}
          </mesh>
        </group>
      );
  }
}

/**
 * 3D Interior Cutaway Slab showing corridor, room partitions, desks/workstations,
 * and highlighted classroom target when the student inspects a floor or navigates to a room.
 */
function CutawayFloorInterior({
  building,
  floor,
  highlightedRoom,
  locale,
}: {
  building: Building;
  floor: number;
  highlightedRoom?: Classroom | null;
  locale: 'en' | 'ar';
}) {
  const [w, h, d] = building.dimensions;
  const floorHeight = h / Math.max(1, building.floors);
  const floorY = Math.max(0.45, (floor - 0.85) * floorHeight);
  const slabW = Math.max(3.6, w * 0.72);
  const slabD = Math.max(3.4, d * 0.68);

  return (
    <group position={[0, floorY, 0]}>
      {/* Illuminated Architectural Floor Plate */}
      <mesh receiveShadow>
        <boxGeometry args={[slabW, 0.14, slabD]} />
        <meshStandardMaterial
          color="#0F172A"
          emissive="#10B981"
          emissiveIntensity={0.25}
          roughness={0.3}
        />
      </mesh>

      {/* Glowing Floor Perimeter Frame */}
      <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[Math.max(slabW, slabD) * 0.56, Math.max(slabW, slabD) * 0.62, 4]} />
        <meshBasicMaterial color="#10B981" side={THREE.DoubleSide} />
      </mesh>

      {/* Central Interior Corridor Strip */}
      <mesh position={[0, 0.09, 0]}>
        <boxGeometry args={[slabW * 0.94, 0.04, slabD * 0.24]} />
        <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.55} />
      </mesh>

      {/* Translucent Interior Classroom Partition Walls */}
      {[-slabW * 0.24, 0, slabW * 0.24].map((px, idx) => (
        <React.Fragment key={idx}>
          <mesh position={[px, 0.45, -slabD * 0.28]}>
            <boxGeometry args={[0.08, 0.72, slabD * 0.34]} />
            <meshStandardMaterial color="#94A3B8" transparent opacity={0.65} />
          </mesh>
          <mesh position={[px, 0.45, slabD * 0.28]}>
            <boxGeometry args={[0.08, 0.72, slabD * 0.34]} />
            <meshStandardMaterial color="#94A3B8" transparent opacity={0.65} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Miniature Classroom Desks / Lab Workstations */}
      {[-slabW * 0.34, -slabW * 0.12, slabW * 0.12, slabW * 0.34].map((dx, i) => (
        <group key={i} position={[dx, 0.2, -slabD * 0.28]}>
          <mesh>
            <boxGeometry args={[0.55, 0.16, 0.45]} />
            <meshStandardMaterial color="#38BDF8" emissive="#0284C7" emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}

      {/* Target Classroom Beacon inside the Cutaway Floor */}
      <group position={[slabW * 0.22, 0.22, slabD * 0.28]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.78, 24]} />
          <meshBasicMaterial color="#10B981" transparent opacity={0.85} />
        </mesh>
        <mesh position={[0, 0.65, 0]}>
          <cylinderGeometry args={[0.08, 0.28, 1.2, 12]} />
          <meshStandardMaterial
            color="#34D399"
            emissive="#10B981"
            emissiveIntensity={1.5}
            transparent
            opacity={0.85}
          />
        </mesh>
        <Html position={[0, 1.5, 0]} center distanceFactor={28} zIndexRange={[30, 0]}>
          <div className="whitespace-nowrap rounded-lg border border-emerald-400 bg-slate-950/95 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-300 shadow-lg">
            {highlightedRoom && highlightedRoom.buildingId === building.id
              ? `${locale === 'ar' ? 'طابق' : 'F'}${highlightedRoom.floor} • ${highlightedRoom.code}`
              : `${locale === 'ar' ? 'طابق' : 'Floor'} ${floor} • ${building.code}`}
          </div>
        </Html>
      </group>
    </group>
  );
}

function BuildingMesh({
  building,
  isNight,
  highlightedRoom,
  cutawayFloor,
  compactLabels,
}: {
  building: Building;
  isNight: boolean;
  highlightedRoom?: Classroom | null;
  cutawayFloor?: number | null;
  compactLabels: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const {
    locale,
    selectedBuildingId,
    setSelectedBuildingId,
    hoveredBuildingId,
    setHoveredBuildingId,
    activeRoute,
  } = useCampus();

  const isSelected = selectedBuildingId === building.id;
  const isHovered = hoveredBuildingId === building.id;
  const isRouteEndpoint =
    activeRoute?.originId === building.id || activeRoute?.destinationId === building.id;
  const hasRoomHighlight = highlightedRoom?.buildingId === building.id;
  const activeCutawayFloor =
    hasRoomHighlight && highlightedRoom
      ? highlightedRoom.floor
      : isSelected && cutawayFloor
      ? cutawayFloor
      : null;

  const [w, h, d] = building.dimensions;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const target = isSelected ? 1.035 : isHovered ? 1.018 : 1.0;
    groupRef.current.scale.lerp(new THREE.Vector3(target, target, target), Math.min(1, delta * 8));
  });

  const baseColor = isNight ? '#1E293B' : '#EAE6DF';
  const trimColor = isNight ? '#334155' : '#D6D1C7';
  const glassColor = isNight ? '#0284C7' : '#38BDF8';

  // Shrink labels automatically when a building is selected or navigation is active
  const shouldShrink = compactLabels || Boolean(activeRoute);
  const showFullName = !shouldShrink || isHovered;

  return (
    <group position={building.position}>
      <group
        ref={groupRef}
        onClick={(e) => {
          e.stopPropagation();
          setSelectedBuildingId(building.id, true);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          setHoveredBuildingId(building.id);
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
          setHoveredBuildingId(null);
        }}
      >
        <RealisticBuildingGeometry
          building={building}
          baseColor={baseColor}
          trimColor={trimColor}
          glassColor={glassColor}
          accentColor={building.accentColor}
          isSelected={isSelected}
          isHovered={isHovered}
          isNight={isNight}
          isCutaway={Boolean(activeCutawayFloor)}
        />
      </group>

      {/* 3D Cutaway Interior Slab & Room Highlights */}
      {activeCutawayFloor && (
        <CutawayFloorInterior
          building={building}
          floor={activeCutawayFloor}
          highlightedRoom={highlightedRoom}
          locale={locale}
        />
      )}

      {/* Ground Selection Halo */}
      <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[Math.max(w, d) * 0.55, Math.max(w, d) * 0.62, 40]} />
        <meshBasicMaterial
          color={building.accentColor}
          transparent
          opacity={isSelected ? 0.92 : isHovered ? 0.55 : 0.16}
        />
      </mesh>

      {/* Adaptive Building Label: shrinks smoothly when a building is selected or navigation begins */}
      <Html
        position={[0, h + (shouldShrink ? 1.15 : 1.85), 0]}
        center
        distanceFactor={shouldShrink ? 32 : 40}
        zIndexRange={[10, 0]}
      >
        <button
          type="button"
          onClick={() => setSelectedBuildingId(building.id, true)}
          dir={locale === 'ar' ? 'rtl' : 'ltr'}
          title={building.name[locale]}
          className={`flex items-center whitespace-nowrap rounded-full border shadow-lg backdrop-blur-md transition-all duration-200 ${
            shouldShrink
              ? isSelected || isRouteEndpoint
                ? 'gap-1 border-emerald-400/90 bg-slate-950/92 px-2 py-0.5 text-[9.5px] font-bold text-white ring-1 ring-emerald-500/35'
                : isHovered
                ? 'gap-1 border-emerald-400/70 bg-slate-950/95 px-2 py-0.5 text-[9.5px] font-semibold text-white'
                : 'gap-1 border-white/10 bg-slate-950/70 px-1.5 py-0.5 text-[8px] font-medium text-slate-300 opacity-70 hover:opacity-100'
              : isSelected
              ? 'gap-1.5 scale-105 border-emerald-400 bg-slate-950/95 px-3 py-1 text-[11px] font-semibold text-white ring-2 ring-emerald-500/35'
              : 'gap-1.5 border-white/15 bg-slate-900/85 px-3 py-1 text-[11px] font-semibold text-slate-100 hover:border-emerald-400/60'
          }`}
        >
          <span
            className={`${shouldShrink ? 'h-1.5 w-1.5' : 'h-2 w-2'} shrink-0 rounded-full`}
            style={{ backgroundColor: building.accentColor }}
          />
          {showFullName ? (
            <>
              <span className={shouldShrink ? 'max-w-[110px] truncate' : ''}>
                {building.name[locale]}
              </span>
              <span className="font-mono text-[8.5px] text-slate-400">{building.code}</span>
            </>
          ) : (
            <span className="font-mono tracking-tight">{building.code}</span>
          )}
        </button>
      </Html>
    </group>
  );
}

/**
 * Living Campus Animations:
 * - Animated student pedestrians walking along campus avenues
 * - Moving vehicles on Shafiq Irshidat Street & Eastern Perimeter Avenue
 * - Animated multi-tier water jets & ripples in the Clock Tower Plaza Fountain
 */
function LivingCampusLife({ isNight }: { isNight: boolean }) {
  const pedestriansRef = useRef<(THREE.Group | null)[]>([]);
  const vehiclesRef = useRef<(THREE.Group | null)[]>([]);
  const fountainRippleRef = useRef<THREE.Mesh>(null);
  const fountainPlumeRef = useRef<THREE.Mesh>(null);

  const pedestrianRoutes = useMemo(
    () => [
      { a: [-31, 2], b: [-3, 2], speed: 0.08, phase: 0.1, color: '#38BDF8' },
      { a: [-23, 2], b: [-11, -3], speed: 0.09, phase: 0.4, color: '#10B981' },
      { a: [-3, 2], b: [0, -16], speed: 0.075, phase: 0.25, color: '#F59E0B' },
      { a: [0, -16], b: [10, -10], speed: 0.085, phase: 0.65, color: '#A855F7' },
      { a: [10, -10], b: [21, -18], speed: 0.08, phase: 0.15, color: '#06B6D4' },
      { a: [-3, 2], b: [0, 7], speed: 0.1, phase: 0.8, color: '#F43F5E' },
      { a: [-12, 7], b: [-14, 18], speed: 0.08, phase: 0.5, color: '#10B981' },
      { a: [9, 1], b: [21, 4], speed: 0.085, phase: 0.35, color: '#3B82F6' },
      { a: [21, -18], b: [26, -7], speed: 0.08, phase: 0.9, color: '#EC4899' },
      { a: [-20, -9], b: [-11, -14], speed: 0.09, phase: 0.2, color: '#14B8A6' },
      { a: [0, 18], b: [-14, 18], speed: 0.075, phase: 0.55, color: '#EAB308' },
      { a: [11, 12], b: [20, 22], speed: 0.07, phase: 0.7, color: '#38BDF8' },
    ],
    []
  );

  const vehicles = useMemo(
    () => [
      // Shafiq Irshidat Street Northbound & Southbound lanes (x = -38.6 & -36.4)
      { x: -38.6, zMin: -34, zMax: 34, dir: 1, speed: 9.5, phase: 0, color: '#F8FAFC' },
      { x: -38.6, zMin: -34, zMax: 34, dir: 1, speed: 11.0, phase: 34, color: '#38BDF8' },
      { x: -36.4, zMin: -34, zMax: 34, dir: -1, speed: 10.2, phase: 16, color: '#F59E0B' },
      // Eastern Perimeter Avenue (x = 37.5)
      { x: 36.8, zMin: -32, zMax: 32, dir: 1, speed: 8.8, phase: 8, color: '#E2E8F0' },
      { x: 38.2, zMin: -32, zMax: 32, dir: -1, speed: 9.4, phase: 40, color: '#10B981' },
    ],
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Animate walking students
    pedestrianRoutes.forEach((route, i) => {
      const grp = pedestriansRef.current[i];
      if (!grp) return;
      const cycle = (t * route.speed + route.phase) % 2;
      const u = cycle <= 1 ? cycle : 2 - cycle;
      const x = route.a[0] + (route.b[0] - route.a[0]) * u;
      const z = route.a[1] + (route.b[1] - route.a[1]) * u;
      const bob = Math.abs(Math.sin(t * 9 + i)) * 0.08;
      grp.position.set(x, bob, z);
    });

    // Animate moving vehicles
    vehicles.forEach((v, i) => {
      const grp = vehiclesRef.current[i];
      if (!grp) return;
      const span = v.zMax - v.zMin;
      const offset = (t * v.speed + v.phase) % span;
      const z = v.dir === 1 ? v.zMin + offset : v.zMax - offset;
      grp.position.set(v.x, 0.28, z);
      grp.rotation.y = v.dir === 1 ? 0 : Math.PI;
    });

    // Animate Clock Tower Fountain water ripple & plume
    if (fountainRippleRef.current) {
      const pulse = (t * 0.7) % 1;
      const scale = 0.55 + pulse * 0.55;
      fountainRippleRef.current.scale.set(scale, scale, 1);
      const mat = fountainRippleRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - pulse) * 0.75;
    }
    if (fountainPlumeRef.current) {
      const jetScale = 0.85 + Math.sin(t * 5) * 0.18;
      fountainPlumeRef.current.scale.set(1, jetScale, 1);
    }
  });

  return (
    <group>
      {/* Walking Students */}
      {pedestrianRoutes.map((route, idx) => (
        <group
          key={`ped-${idx}`}
          ref={(el) => {
            pedestriansRef.current[idx] = el;
          }}
        >
          <mesh position={[0, 0.55, 0]} castShadow>
            <capsuleGeometry args={[0.14, 0.42, 4, 8]} />
            <meshStandardMaterial color={route.color} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.92, 0]}>
            <sphereGeometry args={[0.12, 8, 8]} />
            <meshStandardMaterial color="#FDE68A" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Moving Campus Vehicles & Shuttles */}
      {vehicles.map((v, idx) => (
        <group
          key={`veh-${idx}`}
          ref={(el) => {
            vehiclesRef.current[idx] = el;
          }}
        >
          <RoundedBox args={[0.95, 0.45, 2.0]} radius={0.1} position={[0, 0.12, 0]} castShadow>
            <meshStandardMaterial color={v.color} roughness={0.3} metalness={0.4} />
          </RoundedBox>
          <RoundedBox args={[0.82, 0.34, 1.05]} radius={0.08} position={[0, 0.44, -0.1]}>
            <meshStandardMaterial color="#0F172A" roughness={0.15} metalness={0.8} />
          </RoundedBox>
          {/* Headlights */}
          <mesh position={[-0.3, 0.14, 1.02]}>
            <sphereGeometry args={[0.08, 6, 6]} />
            <meshBasicMaterial color={isNight ? '#FEF08A' : '#FFFFFF'} />
          </mesh>
          <mesh position={[0.3, 0.14, 1.02]}>
            <sphereGeometry args={[0.08, 6, 6]} />
            <meshBasicMaterial color={isNight ? '#FEF08A' : '#FFFFFF'} />
          </mesh>
          {/* Taillights */}
          <mesh position={[-0.3, 0.14, -1.02]}>
            <sphereGeometry args={[0.07, 6, 6]} />
            <meshBasicMaterial color="#EF4444" />
          </mesh>
          <mesh position={[0.3, 0.14, -1.02]}>
            <sphereGeometry args={[0.07, 6, 6]} />
            <meshBasicMaterial color="#EF4444" />
          </mesh>
        </group>
      ))}

      {/* Animated Water Jets & Ripples in Clock Tower Fountain (-23, 0, 2) */}
      <group position={[-23, 0.12, 2]}>
        <mesh ref={fountainRippleRef} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.6, 2.45, 36]} />
          <meshBasicMaterial color="#7DD3FC" transparent opacity={0.7} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={fountainPlumeRef} position={[1.95, 0.38, 0]}>
          <coneGeometry args={[0.28, 0.75, 12]} />
          <meshStandardMaterial
            color="#BAE6FD"
            emissive="#38BDF8"
            emissiveIntensity={0.65}
            transparent
            opacity={0.75}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Renders the real Yarmouk University terrain, Shafiq Irshidat St., eastern perimeter avenue,
 * paved pedestrian avenues matching CAMPUS_EDGES, Clock Tower Plaza, instanced trees, and streetlamps.
 */
function CampusGroundAndLandscape({ isNight }: { isNight: boolean }) {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const crownRef = useRef<THREE.InstancedMesh>(null);
  const lampPoleRef = useRef<THREE.InstancedMesh>(null);
  const lampBulbRef = useRef<THREE.InstancedMesh>(null);

  const treeCoords = useMemo<[number, number, number][]>(
    () => [
      [-28, 0, -0.4], [-28, 0, 4.4],
      [-18, 0, -0.4], [-18, 0, 4.4],
      [-13, 0, -0.4], [-13, 0, 4.4],
      [-8, 0, -0.4], [-8, 0, 4.4],
      [-25.5, 0, -2.5], [-20.5, 0, -2.5], [-25.5, 0, 6.5], [-20.5, 0, 6.5],
      [-25, 0, -20], [-25, 0, -26], [-16, 0, -27], [-16, 0, -18], [-6, 0, -20],
      [-6, 0, -12], [6, 0, -12], [6, 0, -20], [-7, 0, -27], [3, 0, -27],
      [-5, 0, 6], [-5, 0, 11], [5, 0, 6], [5, 0, 11], [-5, 0, 15], [5, 0, 16],
      [15, 0, -12], [16, 0, -4], [26, 0, -15], [29, 0, -1], [27, 0, 9],
      [-21, 0, 12], [-7, 0, 12], [-21, 0, 23], [-7, 0, 23], [-17, 0, 6],
      [11, 0, 18], [11, 0, 25],
    ],
    []
  );

  const lampCoords = useMemo<[number, number][]>(
    () => [
      [-29, 0.2], [-29, 3.8],
      [-20, 0.2], [-20, 3.8],
      [-11, 0.2], [-11, 3.8],
      [-3, 0.2], [-3, 3.8],
      [-20, -15], [-20, -5],
      [-2, -22], [-2, -9],
      [9, -15], [9, -4],
      [19, -12], [24, -2],
      [-14, 11], [-14, 24],
      [0, 13], [11, 17],
      [20, 14], [29, 4],
    ],
    []
  );

  useEffect(() => {
    if (!trunkRef.current || !crownRef.current) return;
    const dummy = new THREE.Object3D();
    treeCoords.forEach(([x, , z], i) => {
      dummy.position.set(x, 0.75, z);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      trunkRef.current!.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 2.05, z);
      const s = 0.85 + (i % 3) * 0.16;
      dummy.scale.set(s, s * 1.15, s);
      dummy.updateMatrix();
      crownRef.current!.setMatrixAt(i, dummy.matrix);
    });
    trunkRef.current.instanceMatrix.needsUpdate = true;
    crownRef.current.instanceMatrix.needsUpdate = true;
  }, [treeCoords]);

  useEffect(() => {
    if (!lampPoleRef.current || !lampBulbRef.current) return;
    const dummy = new THREE.Object3D();
    lampCoords.forEach(([x, z], i) => {
      dummy.position.set(x, 1.6, z);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      lampPoleRef.current!.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 3.3, z);
      dummy.updateMatrix();
      lampBulbRef.current!.setMatrixAt(i, dummy.matrix);
    });
    lampPoleRef.current.instanceMatrix.needsUpdate = true;
    lampBulbRef.current.instanceMatrix.needsUpdate = true;
  }, [lampCoords]);

  const walkwaySegments = useMemo(() => {
    return CAMPUS_EDGES.map((edge, idx) => {
      const a = CAMPUS_NODES[edge.from].position;
      const b = CAMPUS_NODES[edge.to].position;
      const dx = b[0] - a[0];
      const dz = b[2] - a[2];
      const len = Math.hypot(dx, dz);
      const midX = (a[0] + b[0]) / 2;
      const midZ = (a[2] + b[2]) / 2;
      const angle = Math.atan2(dx, dz);
      return { idx, midX, midZ, len, angle };
    });
  }, []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]} receiveShadow>
        <planeGeometry args={[260, 260]} />
        <meshStandardMaterial color={isNight ? '#060911' : '#E2E8F0'} roughness={0.95} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.5, 0, -0.5]} receiveShadow>
        <planeGeometry args={[68, 62]} />
        <meshStandardMaterial color={isNight ? '#0B1618' : '#DCEAD9'} roughness={0.88} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-37.5, 0.02, 0]} receiveShadow>
        <planeGeometry args={[5.4, 74]} />
        <meshStandardMaterial color={isNight ? '#111827' : '#475569'} roughness={0.85} />
      </mesh>
      {Array.from({ length: 18 }).map((_, i) => (
        <mesh
          key={`w-line-${i}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[-37.5, 0.03, -34 + i * 4]}
        >
          <planeGeometry args={[0.18, 1.8]} />
          <meshBasicMaterial color="#FBBF24" opacity={0.75} transparent />
        </mesh>
      ))}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[37.5, 0.02, 0]} receiveShadow>
        <planeGeometry args={[4.6, 70]} />
        <meshStandardMaterial color={isNight ? '#111827' : '#475569'} roughness={0.85} />
      </mesh>

      <mesh position={[-34.2, 0.65, -15.5]} castShadow>
        <boxGeometry args={[0.45, 1.3, 27]} />
        <meshStandardMaterial color={isNight ? '#334155' : '#CBD5E1'} />
      </mesh>
      <mesh position={[-34.2, 0.65, 18.5]} castShadow>
        <boxGeometry args={[0.45, 1.3, 25]} />
        <meshStandardMaterial color={isNight ? '#334155' : '#CBD5E1'} />
      </mesh>

      {walkwaySegments.map((seg) => (
        <mesh
          key={seg.idx}
          position={[seg.midX, 0.03, seg.midZ]}
          rotation={[-Math.PI / 2, 0, seg.angle]}
          receiveShadow
        >
          <planeGeometry args={[1.65, seg.len]} />
          <meshStandardMaterial color={isNight ? '#1E293B' : '#CBD5E1'} roughness={0.75} />
        </mesh>
      ))}

      <mesh position={[-3, 0.04, 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[3.4, 32]} />
        <meshStandardMaterial color={isNight ? '#1E293B' : '#CBD5E1'} roughness={0.7} />
      </mesh>

      <group position={[-23, 0, 2]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]} receiveShadow>
          <circleGeometry args={[3.6, 36]} />
          <meshStandardMaterial color={isNight ? '#1E293B' : '#CBD5E1'} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.07, 0]}>
          <ringGeometry args={[2.5, 3.1, 36]} />
          <meshStandardMaterial color="#0284C7" emissive="#0284C7" emissiveIntensity={0.4} />
        </mesh>
        <RoundedBox args={[1.25, 6.2, 1.25]} radius={0.1} position={[0, 3.1, 0]} castShadow>
          <meshStandardMaterial color={isNight ? '#334155' : '#E7E5E4'} roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 5.2, 0]}>
          <boxGeometry args={[1.38, 1.1, 1.38]} />
          <meshStandardMaterial color="#F8FAFC" emissive="#FBBF24" emissiveIntensity={0.75} />
        </mesh>
        <mesh position={[0, 6.85, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[1.05, 1.3, 4]} />
          <meshStandardMaterial color="#10B981" metalness={0.5} roughness={0.25} />
        </mesh>
      </group>

      <instancedMesh ref={lampPoleRef} args={[undefined, undefined, lampCoords.length]}>
        <cylinderGeometry args={[0.06, 0.09, 3.2, 6]} />
        <meshStandardMaterial color="#475569" metalness={0.6} />
      </instancedMesh>
      <instancedMesh ref={lampBulbRef} args={[undefined, undefined, lampCoords.length]}>
        <sphereGeometry args={[0.2, 10, 10]} />
        <meshStandardMaterial
          color="#FEF08A"
          emissive="#FBBF24"
          emissiveIntensity={isNight ? 2.2 : 0.25}
        />
      </instancedMesh>

      <instancedMesh ref={trunkRef} args={[undefined, undefined, treeCoords.length]} castShadow>
        <cylinderGeometry args={[0.12, 0.18, 1.5, 8]} />
        <meshStandardMaterial color="#78350F" roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={crownRef} args={[undefined, undefined, treeCoords.length]} castShadow>
        <dodecahedronGeometry args={[0.92, 1]} />
        <meshStandardMaterial color={isNight ? '#065F46' : '#16A34A'} roughness={0.75} />
      </instancedMesh>
    </group>
  );
}

/**
 * Renders the pedestrian route tube, floating 3D AR directional arrows along the path,
 * and the live 3D Walker Avatar (supporting both Aerial Follow & First-Person Street View).
 */
function PedestrianRouteSpline({
  walkProgress,
  followWalkCam,
  firstPersonView,
  onWalkPointUpdate,
}: {
  walkProgress: number | null;
  followWalkCam: boolean;
  firstPersonView: boolean;
  onWalkPointUpdate?: (pos: [number, number, number]) => void;
}) {
  const { activeRoute } = useCampus();
  const pulseRef = useRef<THREE.Mesh>(null);
  const walkerGroupRef = useRef<THREE.Group>(null);
  const arrowRefs = useRef<(THREE.Group | null)[]>([]);
  const camTarget = useMemo(() => new THREE.Vector3(), []);
  const camOffset = useMemo(() => new THREE.Vector3(), []);

  const curve = useMemo(() => {
    if (!activeRoute || activeRoute.points.length < 2) return null;
    const vectors = activeRoute.points.map(([x, y, z]) => new THREE.Vector3(x, y + 0.16, z));
    return new THREE.CatmullRomCurve3(vectors, false, 'catmullrom', 0.12);
  }, [activeRoute]);

  // Compute floating 3D AR wayfinding arrow markers along the route
  const arArrowMarkers = useMemo(() => {
    if (!curve) return [];
    const count = Math.min(18, Math.max(4, Math.floor(curve.getLength() / 4.5)));
    const items: { pos: THREE.Vector3; yaw: number }[] = [];
    for (let i = 1; i < count; i++) {
      const u = i / count;
      const pt = curve.getPointAt(u);
      const tan = curve.getTangentAt(u).normalize();
      const yaw = Math.atan2(tan.x, tan.z);
      items.push({ pos: pt, yaw });
    }
    return items;
  }, [curve]);

  useFrame(({ clock, camera }, delta) => {
    if (!curve) return;
    const elapsed = clock.getElapsedTime();

    if (pulseRef.current) {
      const t = (elapsed * 0.35) % 1;
      pulseRef.current.position.copy(curve.getPointAt(t));
    }

    // Sequential floating wave animation for 3D AR directional arrows
    arArrowMarkers.forEach((marker, idx) => {
      const grp = arrowRefs.current[idx];
      if (!grp) return;
      const wave = Math.sin(elapsed * 4.5 - idx * 0.65);
      grp.position.set(marker.pos.x, 1.35 + wave * 0.16, marker.pos.z);
      const scale = 0.92 + Math.max(0, wave) * 0.25;
      grp.scale.set(scale, scale, scale);
    });

    if (walkProgress !== null && walkerGroupRef.current) {
      const clamped = Math.max(0, Math.min(1, walkProgress));
      const pt = curve.getPointAt(clamped);
      const tangent = curve.getTangentAt(clamped).normalize();
      walkerGroupRef.current.position.copy(pt);
      walkerGroupRef.current.lookAt(pt.clone().add(tangent));

      if (onWalkPointUpdate) {
        onWalkPointUpdate([pt.x, pt.y, pt.z]);
      }

      if (firstPersonView) {
        // Eye-level First-Person Street View along the pedestrian avenue
        camOffset.set(pt.x, 2.05, pt.z);
        camTarget.set(pt.x + tangent.x * 12, 2.05, pt.z + tangent.z * 12);
        camera.position.lerp(camOffset, Math.min(1, delta * 5));
        camera.lookAt(camTarget);
      } else if (followWalkCam) {
        camTarget.set(pt.x, 1.5, pt.z);
        camOffset.set(
          pt.x - tangent.x * 13 + 5,
          12.5,
          pt.z - tangent.z * 13 + 8
        );
        camera.position.lerp(camOffset, Math.min(1, delta * 3.5));
        camera.lookAt(camTarget);
      }
    }
  });

  if (!curve) return null;

  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 84, 0.28, 12, false]} />
        <meshStandardMaterial
          color="#10B981"
          emissive="#10B981"
          emissiveIntensity={1.6}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshBasicMaterial color="#A7F3D0" />
      </mesh>

      {/* Floating 3D AR Navigation Arrows */}
      {arArrowMarkers.map((marker, idx) => (
        <group
          key={`ar-arrow-${idx}`}
          ref={(el) => {
            arrowRefs.current[idx] = el;
          }}
          position={[marker.pos.x, 1.35, marker.pos.z]}
          rotation={[0, marker.yaw, 0]}
        >
          {/* Arrowhead Cone pointing along walking direction (+Z in local space) */}
          <mesh position={[0, 0, 0.26]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.32, 0.55, 4]} />
            <meshStandardMaterial
              color="#34D399"
              emissive="#10B981"
              emissiveIntensity={1.45}
              roughness={0.2}
            />
          </mesh>
          {/* Arrow Tail Shaft */}
          <mesh position={[0, 0, -0.14]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.36, 8]} />
            <meshStandardMaterial
              color="#A7F3D0"
              emissive="#10B981"
              emissiveIntensity={1.2}
            />
          </mesh>
        </group>
      ))}

      {/* Live 3D Walk Simulation Navigator Avatar */}
      {walkProgress !== null && !firstPersonView && (
        <group ref={walkerGroupRef}>
          <mesh position={[0, 1.0, 0]} castShadow>
            <capsuleGeometry args={[0.36, 0.85, 8, 16]} />
            <meshStandardMaterial
              color="#38BDF8"
              emissive="#0284C7"
              emissiveIntensity={0.85}
            />
          </mesh>
          <mesh position={[0, 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.65, 1.15, 28]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.85} side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}
    </group>
  );
}

function UserGpsPin({ position }: { position: [number, number, number] }) {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const s = 1 + Math.sin(clock.getElapsedTime() * 4) * 0.22;
    ringRef.current.scale.set(s, s, 1);
  });

  return (
    <group position={[position[0], 0.25, position[2]]}>
      <mesh position={[0, 0.9, 0]}>
        <sphereGeometry args={[0.48, 16, 16]} />
        <meshStandardMaterial color="#0EA5E9" emissive="#0EA5E9" emissiveIntensity={1.1} />
      </mesh>
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.7, 1.25, 28]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/**
 * Silky-Smooth Camera Controller:
 * - Glides smoothly ONLY when a building/preset/route is selected, and immediately yields
 *   when the user pans, orbits, or zooms so the camera NEVER fights manual exploration.
 * - Supports WASD / Arrow-Key smooth ground-plane movement.
 * - Supports First-Person Street View at student eye-level (y = 2.05m).
 */
function CameraController({
  interactive,
  reducedMotion,
  cameraPreset,
  disableAutoTarget,
  firstPersonView,
}: {
  interactive: boolean;
  reducedMotion: boolean;
  cameraPreset?: CameraPresetKey;
  disableAutoTarget: boolean;
  firstPersonView: boolean;
}) {
  const { selectedBuildingId, hasUserSelectedBuilding, activeRoute } = useCampus();
  const controlsRef = useRef<React.ComponentRef<typeof OrbitControls>>(null);
  const targetVec = useMemo(() => new THREE.Vector3(), []);
  const desiredCamPos = useMemo(() => new THREE.Vector3(), []);
  const isGlidingRef = useRef(false);
  const applyingPresetRef = useRef(false);
  const keysPressedRef = useRef<Record<string, boolean>>({});

  // Keyboard WASD & Arrow keys listener for effortless map roaming
  useEffect(() => {
    if (!interactive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      keysPressedRef.current[e.code] = true;
      isGlidingRef.current = false;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysPressedRef.current[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [interactive]);

  // Trigger one-shot smooth flight when camera preset changes
  useEffect(() => {
    if (!cameraPreset) return;
    applyingPresetRef.current = true;
    isGlidingRef.current = true;
    const timer = setTimeout(() => {
      applyingPresetRef.current = false;
      isGlidingRef.current = false;
    }, 950);
    return () => clearTimeout(timer);
  }, [cameraPreset]);

  // Trigger one-shot smooth glide when user selects a building or starts a route
  useEffect(() => {
    if (!hasUserSelectedBuilding && !activeRoute) return;
    isGlidingRef.current = true;
    const timer = setTimeout(() => {
      isGlidingRef.current = false;
    }, 850);
    return () => clearTimeout(timer);
  }, [selectedBuildingId, hasUserSelectedBuilding, activeRoute?.originId, activeRoute?.destinationId]);

  // Position camera at eye-level when First-Person Street View is toggled ON
  useEffect(() => {
    if (!firstPersonView || !controlsRef.current) return;
    isGlidingRef.current = true;
    const timer = setTimeout(() => {
      isGlidingRef.current = false;
    }, 750);
    return () => clearTimeout(timer);
  }, [firstPersonView, selectedBuildingId, activeRoute?.originId, activeRoute?.destinationId]);

  useFrame(({ camera, clock }, delta) => {
    if (!controlsRef.current || disableAutoTarget) return;
    const speed = reducedMotion ? 1 : Math.min(1, delta * 4.5);

    // 1. Handle First-Person Eye-Level Street View
    if (firstPersonView && isGlidingRef.current) {
      if (activeRoute && activeRoute.points.length >= 2) {
        const p0 = activeRoute.points[0];
        const p1 = activeRoute.points[1];
        const dx = p1[0] - p0[0];
        const dz = p1[2] - p0[2];
        const len = Math.max(0.01, Math.hypot(dx, dz));
        desiredCamPos.set(p0[0], 2.05, p0[2]);
        targetVec.set(p0[0] + (dx / len) * 6, 2.0, p0[2] + (dz / len) * 6);
      } else {
        const building = BUILDINGS.find((b) => b.id === selectedBuildingId) ?? BUILDINGS[0];
        const node = CAMPUS_NODES[building.graphNodeId];
        const startPos = node ? node.position : [building.position[0], 0.2, building.position[2] + 7];
        desiredCamPos.set(startPos[0], 2.05, startPos[2]);
        targetVec.set(building.position[0], 2.2, building.position[2]);
      }
      camera.position.lerp(desiredCamPos, speed);
      controlsRef.current.target.lerp(targetVec, speed);
      controlsRef.current.update();
      return;
    }

    // 2. Handle Camera Zone Presets
    if (applyingPresetRef.current && cameraPreset) {
      if (cameraPreset === 'overview') {
        targetVec.set(0, 1.0, 0);
        desiredCamPos.set(-14, 46, 52);
      } else if (cameraPreset === 'plaza') {
        targetVec.set(-20, 1.5, -2);
        desiredCamPos.set(-42, 20, 18);
      } else if (cameraPreset === 'computing') {
        targetVec.set(12, 1.5, -10);
        desiredCamPos.set(28, 24, 14);
      } else if (cameraPreset === 'medical-east') {
        targetVec.set(24, 1.5, -4);
        desiredCamPos.set(46, 24, 18);
      } else if (cameraPreset === 'engineering-sports') {
        targetVec.set(2, 1.5, 19);
        desiredCamPos.set(4, 28, 48);
      }
      camera.position.lerp(desiredCamPos, speed);
      controlsRef.current.target.lerp(targetVec, speed);
      controlsRef.current.update();
      return;
    }

    // 3. One-shot smooth focus glide toward selected building (stops automatically on user drag!)
    if (isGlidingRef.current) {
      const building = BUILDINGS.find((b) => b.id === selectedBuildingId) ?? BUILDINGS[0];
      const [bx, , bz] = building.position;
      targetVec.set(bx, 1.5, bz);
      controlsRef.current.target.lerp(targetVec, speed);
      if (controlsRef.current.target.distanceTo(targetVec) < 0.12) {
        isGlidingRef.current = false;
      }
    }

    // 4. Smooth WASD / Arrow Keys ground-plane roaming
    const keys = keysPressedRef.current;
    if (interactive) {
      const moveSpeed = 24 * delta;
      const forward = new THREE.Vector3();
      camera.getWorldDirection(forward);
      forward.y = 0;
      if (forward.lengthSq() > 0.0001) forward.normalize();
      const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

      const panDelta = new THREE.Vector3();
      if (keys['KeyW'] || keys['ArrowUp']) panDelta.addScaledVector(forward, moveSpeed);
      if (keys['KeyS'] || keys['ArrowDown']) panDelta.addScaledVector(forward, -moveSpeed);
      if (keys['KeyD'] || keys['ArrowRight']) panDelta.addScaledVector(right, moveSpeed);
      if (keys['KeyA'] || keys['ArrowLeft']) panDelta.addScaledVector(right, -moveSpeed);

      if (panDelta.lengthSq() > 0) {
        camera.position.add(panDelta);
        controlsRef.current.target.add(panDelta);
      }
    }

    if (!interactive && !reducedMotion) {
      controlsRef.current.setAzimuthalAngle(Math.sin(clock.getElapsedTime() * 0.22) * 0.38);
    }

    controlsRef.current.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.055}
      screenSpacePanning={false}
      panSpeed={1.25}
      rotateSpeed={0.9}
      zoomSpeed={1.2}
      enableZoom={interactive}
      enablePan={interactive}
      onStart={() => {
        // Immediately yield to user drag/zoom/touch so movement feels 100% responsive
        isGlidingRef.current = false;
        applyingPresetRef.current = false;
      }}
      maxPolarAngle={firstPersonView ? Math.PI / 1.85 : Math.PI / 2.08}
      minDistance={firstPersonView ? 1.5 : 4.5}
      maxDistance={firstPersonView ? 16 : 115}
    />
  );
}

export function CampusBackdrop({
  interactive = true,
  cameraPreset,
  atmosphere,
  walkProgress = null,
  followWalkCam = false,
  firstPersonView = false,
  compactLabels = false,
  cutawayFloor = null,
  userGpsPosition = null,
  highlightedRoom = null,
  onWalkPointUpdate,
}: {
  interactive?: boolean;
  cameraPreset?: CameraPresetKey;
  atmosphere?: CampusAtmosphere;
  walkProgress?: number | null;
  followWalkCam?: boolean;
  firstPersonView?: boolean;
  compactLabels?: boolean;
  cutawayFloor?: number | null;
  userGpsPosition?: [number, number, number] | null;
  highlightedRoom?: Classroom | null;
  onWalkPointUpdate?: (pos: [number, number, number]) => void;
}) {
  const { theme, isAr } = useCampus();
  const effectiveAtmosphere: CampusAtmosphere =
    atmosphere ?? (theme === 'dark' ? 'night' : 'day');
  const isNight = effectiveAtmosphere === 'night';
  const isSunset = effectiveAtmosphere === 'sunset';

  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const skyColor = isNight ? '#05070B' : isSunset ? '#1E1B4B' : '#E0F2FE';
  const sunColor = isSunset ? '#FB923C' : '#FFFBEB';
  const sunIntensity = isNight ? 1.45 : isSunset ? 2.15 : 1.9;
  const ambientIntensity = isNight ? 0.62 : isSunset ? 0.78 : 1.05;

  return (
    <div
      role="region"
      aria-label={
        isAr
          ? 'نموذج حرم جامعة اليرموك ثلاثي الأبعاد المطابق للواقع (22 كلية ومعلم)'
          : 'Yarmouk University Realistic 3D Spatial Campus Scene (22 Faculties & Landmarks)'
      }
      className="relative h-full w-full overflow-hidden"
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [-16, 40, 48], fov: 42, near: 0.1, far: 280 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={[skyColor]} />
        <fog attach="fog" args={[skyColor, 82, 185]} />

        <ambientLight intensity={ambientIntensity} />
        <directionalLight
          position={isSunset ? [-38, 22, 18] : [26, 48, 22]}
          intensity={sunIntensity}
          color={sunColor}
          castShadow
        />
        <hemisphereLight
          args={[
            isNight ? '#38BDF8' : isSunset ? '#FDBA74' : '#BAE6FD',
            isNight ? '#0F172A' : '#CBD5E1',
            isNight ? 0.55 : 0.8,
          ]}
        />
        <pointLight position={[-23, 24, 2]} intensity={isNight ? 0.85 : 0.45} color="#10B981" />

        <CampusGroundAndLandscape isNight={isNight} />

        {!reducedMotion && <LivingCampusLife isNight={isNight} />}

        {BUILDINGS.map((b) => (
          <BuildingMesh
            key={b.id}
            building={b}
            isNight={isNight}
            highlightedRoom={highlightedRoom}
            cutawayFloor={cutawayFloor}
            compactLabels={compactLabels}
          />
        ))}

        <PedestrianRouteSpline
          walkProgress={walkProgress}
          followWalkCam={followWalkCam}
          firstPersonView={firstPersonView}
          onWalkPointUpdate={onWalkPointUpdate}
        />

        {userGpsPosition && <UserGpsPin position={userGpsPosition} />}

        <ContactShadows
          position={[0, 0.05, 0]}
          opacity={isNight ? 0.5 : 0.25}
          scale={105}
          blur={2.2}
          far={14}
        />

        <CameraController
          interactive={interactive}
          reducedMotion={reducedMotion}
          cameraPreset={cameraPreset}
          disableAutoTarget={walkProgress !== null && (followWalkCam || firstPersonView)}
          firstPersonView={firstPersonView}
        />
      </Canvas>
    </div>
  );
}
