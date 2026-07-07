import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, OrbitControls, Stars, Text } from '@react-three/drei'
import * as THREE from 'three'

type Panel = 'home' | 'features' | 'stats'

const panelPositions: Record<Panel, [number, number, number]> = {
  home: [0, 0.4, 0],
  features: [-2.2, 0.2, -0.5],
  stats: [2.2, 0.2, -0.5],
}

interface Scene3DProps {
  activePanel: Panel
}

function FoxCore({ activePanel }: Scene3DProps) {
  const groupRef = useRef<THREE.Group>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const target = panelPositions[activePanel]

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, target[0], 0.04)
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, target[1], 0.04)
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, target[2], 0.04)
    }
    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.6
      ringRef.current.rotation.z += delta * 0.35
    }
  })

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[1.1, 1]} />
          <MeshDistortMaterial
            color="#ff6b35"
            emissive="#ff6b35"
            emissiveIntensity={0.35}
            roughness={0.2}
            metalness={0.8}
            distort={0.35}
            speed={2.5}
          />
        </mesh>
      </Float>

      <mesh ref={ringRef}>
        <torusGeometry args={[1.65, 0.04, 16, 100]} />
        <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={0.5} />
      </mesh>

      <Text
        position={[0, -2.1, 0]}
        fontSize={0.45}
        color="#f4f4f5"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.08}
      >
        FAST FOX
      </Text>
    </group>
  )
}

function FloatingCards({ activePanel }: Scene3DProps) {
  const cards: { id: Panel; position: [number, number, number]; color: string }[] = [
    { id: 'home', position: [0, -0.8, 1.2], color: '#ff6b35' },
    { id: 'features', position: [-2.5, 0, 0.8], color: '#7c3aed' },
    { id: 'stats', position: [2.5, 0, 0.8], color: '#06b6d4' },
  ]

  return (
    <>
      {cards.map((card, i) => {
        const isActive = activePanel === card.id
        return (
          <Float key={card.id} speed={1.5 + i * 0.3} floatIntensity={0.4}>
            <mesh position={card.position} scale={isActive ? 1.15 : 0.85}>
              <boxGeometry args={[1.4, 0.9, 0.08]} />
              <meshStandardMaterial
                color={card.color}
                emissive={card.color}
                emissiveIntensity={isActive ? 0.4 : 0.15}
                transparent
                opacity={isActive ? 0.95 : 0.55}
                metalness={0.7}
                roughness={0.2}
              />
            </mesh>
          </Float>
        )
      })}
    </>
  )
}

function Particles() {
  const count = 120
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10
  }

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#ff6b35" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

export default function Scene3D({ activePanel }: Scene3DProps) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#fff5ee" />
      <pointLight position={[-4, 2, 2]} intensity={2} color="#7c3aed" />
      <pointLight position={[4, -1, 3]} intensity={1.5} color="#ff6b35" />

      <Stars radius={50} depth={30} count={2000} factor={3} saturation={0.2} fade speed={0.5} />
      <Particles />
      <FoxCore activePanel={activePanel} />
      <FloatingCards activePanel={activePanel} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#111118" metalness={0.9} roughness={0.4} />
      </mesh>

      <OrbitControls
        enablePan={false}
        enableZoom
        minDistance={4}
        maxDistance={12}
        maxPolarAngle={Math.PI / 2.1}
        minPolarAngle={Math.PI / 4}
      />
    </>
  )
}
