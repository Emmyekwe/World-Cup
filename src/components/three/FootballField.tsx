import GoalPost from './GoalPost'

const PITCH_W = 22
const PITCH_L = 36
const LINE = 0.07
const LINE_OPACITY = 0.22

const PEN_W = 9
const PEN_D = 5.5
const GOAL_AREA_W = 5.5
const GOAL_AREA_D = 2
const CENTER_R = 3.2
const HALF_L = PITCH_L / 2

function FieldLine({
  width,
  depth,
  x,
  z,
}: {
  width: number
  depth: number
  x: number
  z: number
}) {
  return (
    <mesh position={[x, 0.02, z]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[width, depth]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={LINE_OPACITY} />
    </mesh>
  )
}

function BoxOutline({
  width,
  depth,
  x,
  z,
}: {
  width: number
  depth: number
  x: number
  z: number
}) {
  return (
    <group>
      <FieldLine width={width} depth={LINE} x={x} z={z + depth / 2} />
      <FieldLine width={width} depth={LINE} x={x} z={z - depth / 2} />
      <FieldLine width={LINE} depth={depth} x={x - width / 2} z={z} />
      <FieldLine width={LINE} depth={depth} x={x + width / 2} z={z} />
    </group>
  )
}

export default function FootballField() {
  return (
    <group rotation={[-Math.PI / 2.15, 0, 0]} position={[0, -2, -4]}>
      {/* Grass */}
      <mesh receiveShadow>
        <planeGeometry args={[PITCH_W, PITCH_L]} />
        <meshStandardMaterial color="#1a7a42" transparent opacity={0.28} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={[PITCH_W, PITCH_L]} />
        <meshStandardMaterial color="#145c32" transparent opacity={0.12} roughness={1} />
      </mesh>

      {/* Touchlines & goal lines */}
      <BoxOutline width={PITCH_W} depth={PITCH_L} x={0} z={0} />

      {/* Halfway line */}
      <FieldLine width={PITCH_W} depth={LINE} x={0} z={0} />

      {/* Center circle */}
      <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[CENTER_R - LINE / 2, CENTER_R + LINE / 2, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={LINE_OPACITY} />
      </mesh>
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.12, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={LINE_OPACITY} />
      </mesh>

      {/* Penalty boxes — near end */}
      <BoxOutline width={PEN_W} depth={PEN_D} x={0} z={-HALF_L + PEN_D / 2} />
      <BoxOutline
        width={GOAL_AREA_W}
        depth={GOAL_AREA_D}
        x={0}
        z={-HALF_L + GOAL_AREA_D / 2}
      />
      <mesh position={[0, 0.03, -HALF_L + PEN_D * 0.72]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.1, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={LINE_OPACITY} />
      </mesh>

      {/* Penalty boxes — far end */}
      <BoxOutline width={PEN_W} depth={PEN_D} x={0} z={HALF_L - PEN_D / 2} />
      <BoxOutline
        width={GOAL_AREA_W}
        depth={GOAL_AREA_D}
        x={0}
        z={HALF_L - GOAL_AREA_D / 2}
      />
      <mesh position={[0, 0.03, HALF_L - PEN_D * 0.72]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.1, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={LINE_OPACITY} />
      </mesh>

      {/* Goal posts at both ends */}
      <GoalPost
        position={[0, 0.02, -HALF_L]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={0.9}
        opacity={0.45}
      />
      <GoalPost
        position={[0, 0.02, HALF_L]}
        rotation={[-Math.PI / 2, Math.PI, 0]}
        scale={0.9}
        opacity={0.45}
      />
    </group>
  )
}
