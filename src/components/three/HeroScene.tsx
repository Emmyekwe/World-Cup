import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import SoccerBall from './SoccerBall'
import Trophy from './Trophy'

function HeroSceneContent() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
      <directionalLight position={[-3, 2, -2]} intensity={0.4} color="#00a651" />
      <pointLight position={[0, 3, 2]} intensity={0.6} color="#ffd700" />

      <SoccerBall position={[2.2, 0.2, 0]} scale={0.85} interactive />
      <Trophy position={[-2, -0.3, -0.5]} scale={0.9} />
    </>
  )
}

interface HeroSceneProps {
  className?: string
}

export default function HeroScene({ className = '' }: HeroSceneProps) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) {
    return (
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-wc-green/5 to-wc-gold/5 ${className}`}
        aria-hidden="true"
      />
    )
  }

  return (
    <div className={`absolute inset-0 ${className}`} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
        className="pointer-events-auto"
      >
        <Suspense fallback={null}>
          <HeroSceneContent />
        </Suspense>
      </Canvas>
    </div>
  )
}
