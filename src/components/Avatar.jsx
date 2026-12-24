import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { clone as cloneSkeleton } from 'three/addons/utils/SkeletonUtils.js'
import * as THREE from 'three'

const MODEL_PATH = '/models/prajjwal-avatar.glb'
const TARGET_HEIGHT = 2.35

export default function Avatar({ zeroGravity = false }) {
  const { scene } = useGLTF(MODEL_PATH)
  const floatingRoot = useRef()
  const model = useMemo(() => {
    const clone = cloneSkeleton(scene)
    clone.traverse((object) => {
      if (!object.isMesh) return
      object.castShadow = true
      object.receiveShadow = true
      object.frustumCulled = true
    })

    const bounds = new THREE.Box3().setFromObject(clone)
    const size = bounds.getSize(new THREE.Vector3())
    const center = bounds.getCenter(new THREE.Vector3())
    const scale = size.y > 0 ? TARGET_HEIGHT / size.y : 1

    return { scene: clone, center, scale }
  }, [scene])

  const reduceMotion = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useFrame((state) => {
    if (!floatingRoot.current) return
    const time = reduceMotion.current ? 0 : state.clock.elapsedTime
    const amplitude = reduceMotion.current ? 0 : zeroGravity ? 0.16 : 0.045
    const drift = zeroGravity && !reduceMotion.current ? Math.sin(time * 0.32) * 0.055 : 0
    floatingRoot.current.position.y = Math.sin(time * 0.68) * amplitude + drift
    floatingRoot.current.rotation.z = Math.sin(time * 0.38) * (reduceMotion.current ? 0 : zeroGravity ? 0.035 : 0.012)
  })

  return (
    <group ref={floatingRoot}>
      <group
        scale={model.scale}
        position={[
          -model.center.x * model.scale,
          -model.center.y * model.scale,
          -model.center.z * model.scale,
        ]}
      >
        <primitive object={model.scene} dispose={null} />
      </group>
    </group>
  )
}

useGLTF.preload(MODEL_PATH)
