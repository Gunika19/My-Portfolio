import { Float, RoundedBox, Sparkles } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { MathUtils, type Group } from 'three'
import { useRef } from 'react'

function CrystalBattery() {
  const object = useRef<Group>(null)
  const squish = useRef(0)

  useFrame((state, delta) => {
    if (!object.current) return
    squish.current = Math.max(0, squish.current - delta * 2.8)
    const press = Math.sin((squish.current / 1) * Math.PI) * 0.16
    object.current.scale.set(1 + press * 0.5, 1 - press, 1 + press * 0.5)
    object.current.rotation.y = MathUtils.damp(object.current.rotation.y, state.pointer.x * 0.3, 4, delta)
    object.current.rotation.x = MathUtils.damp(object.current.rotation.x, -state.pointer.y * 0.2, 4, delta)
  })

  return (
    <Float speed={1.15} rotationIntensity={0.14} floatIntensity={0.42}>
      <group ref={object} onClick={() => { squish.current = 1 }}>
        <mesh>
          <icosahedronGeometry args={[1.12, 0]} />
          <meshPhysicalMaterial color="#e9bbd3" roughness={0.16} metalness={0.2} transmission={0.28} thickness={0.8} transparent opacity={0.86} />
        </mesh>
        <RoundedBox args={[0.7, 1.08, 0.22]} radius={0.12} smoothness={5} position={[0, 0, 0.17]}>
          <meshPhysicalMaterial color="#fff8fa" roughness={0.24} metalness={0.12} />
        </RoundedBox>
        <RoundedBox args={[0.28, 0.13, 0.22]} radius={0.04} smoothness={4} position={[0, 0.62, 0.17]}>
          <meshStandardMaterial color="#c2185b" roughness={0.25} metalness={0.25} />
        </RoundedBox>
        {[-0.28, 0, 0.28].map((x, index) => (
          <RoundedBox key={x} args={[0.13, 0.34 + index * 0.08, 0.035]} radius={0.05} smoothness={4} position={[x, -0.08, 0.3]}>
            <meshStandardMaterial color={index === 1 ? '#c2185b' : '#f4a7b9'} emissive="#8f1749" emissiveIntensity={0.12} />
          </RoundedBox>
        ))}
        <mesh rotation={[0.7, 0.2, 0.35]}>
          <torusGeometry args={[1.34, 0.012, 8, 96]} />
          <meshBasicMaterial color="#c2185b" transparent opacity={0.65} />
        </mesh>
        <mesh rotation={[1.25, 0.3, -0.2]}>
          <torusGeometry args={[1.42, 0.009, 8, 96]} />
          <meshBasicMaterial color="#a18ab7" transparent opacity={0.7} />
        </mesh>
      </group>
    </Float>
  )
}

export default function HeroObject() {
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 36 }} dpr={[1, 1.4]}>
      <ambientLight intensity={1.45} />
      <directionalLight position={[3, 4, 4]} intensity={2.2} color="#fff3f8" />
      <pointLight position={[-3, -1, 2]} intensity={14} color="#d58cb1" />
      <CrystalBattery />
      <Sparkles count={22} scale={3.5} size={3.2} speed={0.24} color="#c2185b" />
    </Canvas>
  )
}
