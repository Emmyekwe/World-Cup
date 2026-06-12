import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import type { Group } from 'three'

interface TrophyProps {
  position?: [number, number, number]
  scale?: number
}

export default function Trophy({
  position = [0, 0, 0],
  scale = 1,
}: TrophyProps) {
  const group = useRef<Group>(null)

  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.4) * 0.15 + state.pointer.x * 0.2
  })

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={group} position={position} scale={scale}>
        <mesh position={[0, 0.6, 0]} castShadow>
          <torusGeometry args={[0.55, 0.08, 12, 32]} />
          <meshStandardMaterial
            color="#ffd700"
            roughness={0.2}
            metalness={0.9}
            emissive="#ffd700"
            emissiveIntensity={0.15}
          />
        </mesh>
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.18, 0.5, 16]} />
          <meshStandardMaterial
            color="#ffd700"
            roughness={0.25}
            metalness={0.85}
          />
        </mesh>
        <mesh position={[0, -0.2, 0]} castShadow>
          <cylinderGeometry args={[0.35, 0.35, 0.08, 24]} />
          <meshStandardMaterial
            color="#ffd700"
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>
        <pointLight
          position={[0, 0.8, 0.5]}
          color="#ffd700"
          intensity={2}
          distance={3}
        />
      </group>
    </Float>
  )
}
