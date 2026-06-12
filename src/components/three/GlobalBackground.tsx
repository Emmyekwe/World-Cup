import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import FootballField from './FootballField'

function FieldScene() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[0, 10, 5]} intensity={0.55} color="#ffffff" />
      <directionalLight position={[0, 6, -8]} intensity={0.2} color="#8fd4a8" />
      <FootballField />
    </>
  )
}

export default function GlobalBackground() {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) return null

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 14, 18], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <FieldScene />
        </Suspense>
      </Canvas>
    </div>
  )
}
