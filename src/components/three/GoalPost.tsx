interface GoalPostProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  opacity?: number
}

export default function GoalPost({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  opacity = 0.45,
}: GoalPostProps) {
  const postMaterial = {
    color: '#ffffff',
    transparent: true,
    opacity,
    roughness: 0.3,
    metalness: 0.15,
  }

  const s = scale
  const width = 2.4 * s
  const height = 1.35 * s
  const postRadius = 0.055 * s

  return (
    <group position={position} rotation={rotation} scale={s}>
      <mesh position={[-width / 2, height / 2, 0]}>
        <cylinderGeometry args={[postRadius, postRadius, height, 8]} />
        <meshStandardMaterial {...postMaterial} />
      </mesh>
      <mesh position={[width / 2, height / 2, 0]}>
        <cylinderGeometry args={[postRadius, postRadius, height, 8]} />
        <meshStandardMaterial {...postMaterial} />
      </mesh>
      <mesh position={[0, height, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[postRadius, postRadius, width, 8]} />
        <meshStandardMaterial {...postMaterial} />
      </mesh>

      <mesh position={[0, height / 2, -0.12]}>
        <boxGeometry args={[width, height, 0.02]} />
        <meshBasicMaterial
          color="#ffffff"
          wireframe
          transparent
          opacity={opacity * 0.35}
        />
      </mesh>
    </group>
  )
}
