"use client"

import { useRef, useMemo } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Float, MeshDistortMaterial, Sphere, Stars } from "@react-three/drei"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import * as THREE from "three"

function FloatingOrb({ position, color, speed = 1 }: { position: [number, number, number]; color: string; speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.3
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3
    }
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  )
}

function ParticleField() {
  const count = 1000
  const meshRef = useRef<THREE.Points>(null)

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20

      colors[i * 3] = 0
      colors[i * 3 + 1] = 0.94
      colors[i * 3 + 2] = 1
    }

    return [positions, colors]
  }, [])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.05
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

function CoreSphere() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05
      meshRef.current.scale.set(scale, scale, scale)
    }
  })

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[2, 4]} />
      <meshStandardMaterial
        color="#00f0ff"
        wireframe
        transparent
        opacity={0.3}
        emissive="#00f0ff"
        emissiveIntensity={0.5}
      />
    </mesh>
  )
}

function RingSystem() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = state.clock.elapsedTime * 0.1
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15
    }
  })

  const rings = [
    { radius: 3.5, tube: 0.02, speed: 1 },
    { radius: 4.5, tube: 0.015, speed: -0.8 },
    { radius: 5.5, tube: 0.01, speed: 0.6 },
  ]

  return (
    <group ref={groupRef}>
      {rings.map((ring, i) => (
        <mesh key={i} rotation={[Math.PI / 2.5, 0, 0]}>
          <torusGeometry args={[ring.radius, ring.tube, 16, 100]} />
          <meshStandardMaterial
            color="#00f0ff"
            transparent
            opacity={0.4}
            emissive="#00f0ff"
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00f0ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />

      <CoreSphere />
      <RingSystem />
      <ParticleField />

      <FloatingOrb position={[4, 2, -2]} color="#00f0ff" speed={1.2} />
      <FloatingOrb position={[-3, -1, 3]} color="#00d4ff" speed={0.8} />
      <FloatingOrb position={[2, -3, -4]} color="#0099ff" speed={1.5} />

      <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 1.5}
        minPolarAngle={Math.PI / 3}
      />
    </>
  )
}

export default function Advanced3D() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[#02040a]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#00f0ff] text-sm font-mono tracking-widest uppercase mb-4 block">
            Three.js Experience
          </span>
          <h2 className="text-4xl md:text-6xl font-clash font-bold mb-6">
            Immersive <span className="gradient-text">3D</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Interactive WebGL scene powered by React Three Fiber
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative rounded-3xl overflow-hidden border border-[#00f0ff]/10"
          style={{ height: "600px" }}
        >
          <Canvas
            camera={{ position: [0, 0, 10], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
            dpr={[1, 2]}
          >
            <Scene />
          </Canvas>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-6">
            {["Drag to Rotate", "Scroll to Zoom", "Click to Interact"].map((label) => (
              <span key={label} className="text-xs text-white/30 font-mono px-3 py-1 rounded-full glass">
                {label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
