import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import type { Group } from 'three'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const GROUP_LETTERS = 'ABCDEFGHIJKL'.split('')

function GroupRing() {
  const group = useRef<Group>(null)

  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = state.clock.elapsedTime * 0.15
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
  })

  return (
    <group ref={group}>
      {GROUP_LETTERS.map((letter, i) => {
        const angle = (i / 12) * Math.PI * 2
        const radius = 1.6
        return (
          <Float key={letter} speed={1.5} floatIntensity={0.2}>
            <mesh position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}>
              <sphereGeometry args={[0.12, 12, 12]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#00a651' : '#ffd700'}
                emissive={i % 2 === 0 ? '#00a651' : '#ffd700'}
                emissiveIntensity={0.3}
                roughness={0.3}
                metalness={0.6}
              />
            </mesh>
          </Float>
        )
      })}
      <mesh>
        <torusGeometry args={[1.6, 0.015, 8, 64]} />
        <meshBasicMaterial color="#1e3a5f" transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

interface PageBannerSceneProps {
  className?: string
}

export default function PageBannerScene({ className = '' }: PageBannerSceneProps) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) return null

  return (
    <div className={`h-28 w-28 shrink-0 ${className}`} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[2, 2, 3]} intensity={1} />
        <Suspense fallback={null}>
          <GroupRing />
        </Suspense>
      </Canvas>
    </div>
  )
}
