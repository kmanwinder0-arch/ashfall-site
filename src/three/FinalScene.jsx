import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import EmberField from './EmberField'

function DriftingCamera({ reducedMotion }) {
  const group = useRef()
  useFrame(({ clock, camera }) => {
    if (reducedMotion) return
    const t = clock.elapsedTime
    camera.position.x = Math.sin(t * 0.08) * 1.4
    camera.position.y = Math.sin(t * 0.05) * 0.6
    camera.lookAt(0, 0, 0)
  })
  return <group ref={group} />
}

function Tower() {
  return (
    <mesh position={[0, -2.4, -2]}>
      <cylinderGeometry args={[0.35, 0.6, 6, 8]} />
      <meshStandardMaterial color="#0d0d0d" roughness={0.9} metalness={0.1} />
    </mesh>
  )
}

export default function FinalScene({ reducedMotion }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0.4, 7], fov: 45 }}
    >
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 4, 14]} />

      <ambientLight intensity={0.15} />
      <pointLight position={[2, 3, 4]} intensity={1.4} color="#ff4d6d" />
      <spotLight position={[-3, 5, 2]} angle={0.4} penumbra={0.8} intensity={2.2} color="#ffffff" />

      <Suspense fallback={null}>
        <Tower />
        <EmberField reducedMotion={reducedMotion} />
      </Suspense>

      <DriftingCamera reducedMotion={reducedMotion} />

      {!reducedMotion && (
        <EffectComposer>
          <Bloom intensity={0.9} luminanceThreshold={0.15} luminanceSmoothing={0.4} mipmapBlur />
          <Vignette eskil={false} offset={0.2} darkness={0.9} />
        </EffectComposer>
      )}
    </Canvas>
  )
}
