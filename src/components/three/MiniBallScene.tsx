import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import SoccerBall from './SoccerBall'

interface MiniBallSceneProps {
  className?: string
}

export default function MiniBallScene({ className = '' }: MiniBallSceneProps) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) return null

  return (
    <div className={`h-24 w-24 shrink-0 ${className}`} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 3, 2]} intensity={1} />
        <Suspense fallback={null}>
          <SoccerBall scale={0.7} interactive />
        </Suspense>
      </Canvas>
    </div>
  )
}
