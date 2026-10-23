import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Edges, Float, Stars } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'

const NAVY = '#2b4fb5'
const BLUE = '#4f7bff'
const NODE = '#9db4ff'
const PULSE = '#d6e2ff'

// A 3×3×3 grid of nodes split into three layers along x. Each layer is fully
// connected to the next, like the hidden layers of a neural network.
const COORDS = [-0.9, 0, 0.9]
const PULSE_COUNT = 28

function buildNetwork() {
  const layers = COORDS.map((x) => {
    const layer = []
    for (const y of COORDS) for (const z of COORDS) layer.push(new THREE.Vector3(x, y, z))
    return layer
  })
  const segments = []
  for (let l = 0; l < layers.length - 1; l++) {
    for (const a of layers[l]) for (const b of layers[l + 1]) segments.push(a, b)
  }
  return { layers, nodes: layers.flat(), lines: new THREE.BufferGeometry().setFromPoints(segments) }
}

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

function Pulses({ layers }) {
  const mesh = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const pulses = useMemo(
    () =>
      Array.from({ length: PULSE_COUNT }, () => ({
        layer: 0,
        from: pick(layers[0]),
        to: pick(layers[1]),
        t: Math.random(),
        speed: 0.5 + Math.random() * 0.6,
      })),
    [layers]
  )

  useFrame((_, delta) => {
    pulses.forEach((p, i) => {
      p.t += delta * p.speed
      if (p.t >= 1) {
        p.t = 0
        if (p.layer < layers.length - 2) {
          // Signal continues forward into the next layer
          p.layer += 1
          p.from = p.to
        } else {
          // Start a new signal at the input layer
          p.layer = 0
          p.from = pick(layers[0])
        }
        p.to = pick(layers[p.layer + 1])
      }
      dummy.position.lerpVectors(p.from, p.to, p.t)
      dummy.scale.setScalar(Math.sin(p.t * Math.PI) * 0.9 + 0.1)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, PULSE_COUNT]}>
      <sphereGeometry args={[0.045, 12, 12]} />
      <meshBasicMaterial color={PULSE} toneMapped={false} />
    </instancedMesh>
  )
}

function NeuralCube() {
  const group = useRef()
  const inner = useRef()
  const { viewport } = useThree()
  const { layers, nodes, lines } = useMemo(buildNetwork, [])

  // Sit to the right of the headline on wide screens, low and off to the side on phones
  const wide = viewport.width > 8
  const baseX = wide ? viewport.width * 0.22 : viewport.width * 0.3
  const baseY = wide ? 0 : -viewport.height * 0.28
  const scale = wide ? 0.85 : 0.6

  useFrame((state, delta) => {
    const g = group.current
    g.rotation.y += delta * 0.2
    // Ease toward the cursor for a parallax feel
    g.rotation.x += (0.45 + state.pointer.y * 0.3 - g.rotation.x) * 0.04
    g.position.x += (baseX + state.pointer.x * 0.4 - g.position.x) * 0.04
    g.position.y += (baseY - g.position.y) * 0.04
    inner.current.rotation.y -= delta * 0.12
  })

  return (
    <group ref={group} scale={scale}>
      {/* Glass shell */}
      <mesh>
        <boxGeometry args={[2.6, 2.6, 2.6]} />
        <meshPhysicalMaterial color={NAVY} transparent opacity={0.08} roughness={0.1} metalness={0.2} depthWrite={false} />
        <Edges color={BLUE} threshold={15} />
      </mesh>
      {/* Outer frame */}
      <mesh>
        <boxGeometry args={[3.2, 3.2, 3.2]} />
        <meshBasicMaterial visible={false} />
        <Edges color={NAVY} />
      </mesh>

      <group ref={inner}>
        <lineSegments geometry={lines}>
          <lineBasicMaterial color={BLUE} transparent opacity={0.18} />
        </lineSegments>
        {nodes.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshStandardMaterial color={NODE} emissive={BLUE} emissiveIntensity={1.2} toneMapped={false} />
          </mesh>
        ))}
        <Pulses layers={layers} />
      </group>
    </group>
  )
}

const SHAPES = [
  { pos: [-5, 2.2, -2], size: 0.32, wire: true },
  { pos: [-3.6, -2.4, -1], size: 0.22, wire: false },
  { pos: [4.8, 2.8, -3], size: 0.38, wire: true },
  { pos: [6, -2.4, -1.5], size: 0.24, wire: false },
  { pos: [-0.8, 3.3, -4], size: 0.26, wire: true },
  { pos: [1.4, -3.2, -2], size: 0.2, wire: false },
]

function FloatingCube({ pos, size, wire }) {
  return (
    <Float speed={1.4} rotationIntensity={2} floatIntensity={1.6}>
      <mesh position={pos} scale={size}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={wire ? BLUE : NAVY} metalness={0.6} roughness={0.3} wireframe={wire} />
      </mesh>
    </Float>
  )
}

export default function HeroScene() {
  const reduceMotion = useReducedMotion()

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      dpr={[1, 2]}
      frameloop={reduceMotion ? 'demand' : 'always'}
      // Listen on the whole page so the parallax works under the hero text
      eventSource={document.getElementById('root')}
      eventPrefix="client"
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 3, 4]} intensity={40} color={BLUE} />
      <pointLight position={[-4, -2, 3]} intensity={20} color="#ffffff" />
      <Stars radius={60} depth={40} count={1500} factor={3} saturation={0} fade speed={0.5} />
      <NeuralCube />
      {SHAPES.map((s, i) => (
        <FloatingCube key={i} {...s} />
      ))}
    </Canvas>
  )
}
