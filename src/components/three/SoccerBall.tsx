import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import type { Group } from 'three'
import * as THREE from 'three'

interface SoccerBallProps {
  position?: [number, number, number]
  scale?: number
  interactive?: boolean
}

export default function SoccerBall({
  position = [0, 0, 0],
  scale = 1,
  interactive = false,
}: SoccerBallProps) {
  const group = useRef<Group>(null)
  const target = useRef({ x: 0, y: 0 })

  useFrame((state) => {
    if (!group.current) return

    if (interactive) {
      target.current.x = THREE.MathUtils.lerp(
        target.current.x,
        state.pointer.y * 0.4,
        0.06,
      )
      target.current.y = THREE.MathUtils.lerp(
        target.current.y,
        state.pointer.x * 0.6,
        0.06,
      )
      group.current.rotation.x = target.current.x
      group.current.rotation.y = target.current.y
    } else {
      group.current.rotation.y += 0.004
    }
  })

  const s = scale
  const edgeGeometry = useMemo(
    () => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.01, 1)),
    [],
  )

  return (
    <Float speed={1.8} rotationIntensity={0.15} floatIntensity={0.35}>
      <group ref={group} position={position} scale={s}>
        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#f5f5f5"
            roughness={0.35}
            metalness={0.05}
            flatShading
          />
        </mesh>
        <lineSegments geometry={edgeGeometry}>
          <lineBasicMaterial color="#1a1a1a" transparent opacity={0.85} />
        </lineSegments>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh
            key={i}
            position={[
              Math.sin(i * 1.25) * 0.55,
              Math.cos(i * 0.9) * 0.45,
              Math.sin(i * 0.7 + 1) * 0.55,
            ]}
            rotation={[i * 0.5, i * 0.8, 0]}
          >
            <circleGeometry args={[0.18, 6]} />
            <meshStandardMaterial color="#111" roughness={0.6} side={2} />
          </mesh>
        ))}
      </group>
    </Float>
  )
}
