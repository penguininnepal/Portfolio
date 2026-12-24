import { Suspense, useEffect, useMemo, useRef, useState, Component } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import Avatar from './Avatar'

class Boundary extends Component {
  constructor(p) { super(p); this.state = { err: false } }
  static getDerivedStateFromError() { return { err: true } }
  componentDidCatch(error) { console.error('Failed to render portfolio 3D model', error) }
  render() { return this.state.err ? this.props.fallback : this.props.children }
}

function makeCurvedPlaneGeo(w, h, curve) {
  const g = new THREE.PlaneGeometry(w, h, 28, 14)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const nx = x / (w / 2)
    const ny = y / (h / 2)
    // curve only the left/right edge area; bend edges backward for a clean spiral-edge look
    const edge = Math.pow(Math.abs(nx), 1.8)
    const z = -edge * curve - (1 - ny * ny) * edge * curve * 0.08
    pos.setZ(i, z)
  }
  pos.needsUpdate = true
  g.computeVertexNormals()
  return g
}

function ProjectCard({ project, index, total, radius, cardScale, hovered, setHovered, onSelectProject, zeroGravity, progressRef }) {
  const group = useRef()
  const frontMesh = useRef()
  const matFront = useRef()
  const matBack = useRef()
  const lanes = 6
  const laneIndex = index % lanes
  const laneRank = Math.floor(index / lanes)
  const loopPosition = THREE.MathUtils.euclideanModulo(index / total + progressRef.current, 1)
  const turns = 1.8
  const strandStep = Math.PI * 2 / lanes
  const laneAngle = laneIndex * strandStep + laneRank * strandStep * 0.18
  const angle = laneAngle + loopPosition * Math.PI * 2 * turns
  const laneRadius = radius * (0.78 + (laneIndex % 3) * 0.09)
  const baseX = Math.sin(angle) * laneRadius
  const baseZ = Math.cos(angle) * laneRadius
  const ySpan = 7.2
  const baseY = -3.6 + loopPosition * ySpan
  const isHover = hovered === index
  const baseH = 0.72 * cardScale
  const [aspect, setAspect] = useState(1)
  const [tex] = useState(() => {
    if (!project.image) return null
    const t = new THREE.TextureLoader().load(project.image, (loaded) => {
      const img = loaded.image
      if (img?.width && img?.height) setAspect(img.width / img.height)
    })
    t.colorSpace = THREE.SRGBColorSpace
    return t
  })

  const w = baseH * aspect
  const h = baseH
  const maxCurve = w * 0.22
  const flatGeo = useMemo(() => new THREE.PlaneGeometry(w, h, 28, 14), [w, h])
  const curvedGeo = useMemo(() => makeCurvedPlaneGeo(w, h, maxCurve), [w, h, maxCurve])
  const frontGeo = useMemo(() => flatGeo.clone(), [flatGeo])
  const backGeo = useMemo(() => new THREE.PlaneGeometry(w, h, 1, 1), [w, h]) // always flat
  const reduceMotion = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => () => {
    flatGeo.dispose()
    curvedGeo.dispose()
    frontGeo.dispose()
    backGeo.dispose()
    tex?.dispose()
  }, [flatGeo, curvedGeo, frontGeo, backGeo, tex])

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    const motionTime = reduceMotion.current ? 0 : t
    const targetDepth = isHover ? 0.22 : 0
    const phase = index * 1.73
    const lanes = 6
    const laneIndex = index % lanes
    const laneRank = Math.floor(index / lanes)
    const loopPosition = THREE.MathUtils.euclideanModulo(index / total + progressRef.current, 1)
    const loopY = -3.6 + loopPosition * 7.2
    const strandStep = Math.PI * 2 / lanes
    const laneAngle = laneIndex * strandStep + laneRank * strandStep * 0.18
    const loopAngle = laneAngle + loopPosition * Math.PI * 2 * 1.8
    const laneRadius = radius * (0.78 + (laneIndex % 3) * 0.09)
    const loopX = Math.sin(loopAngle) * laneRadius
    const loopZ = Math.cos(loopAngle) * laneRadius
    const targetX = zeroGravity
      ? baseX + Math.sin(motionTime * (0.16 + (index % 5) * 0.018) + phase) * (reduceMotion.current ? 0 : 0.9)
      : loopX
    const targetY = zeroGravity
      ? baseY + Math.sin(motionTime * (0.24 + (index % 4) * 0.025) + phase) * (reduceMotion.current ? 0 : 0.62)
      : loopY + Math.sin(motionTime * 0.5 + index * 0.6) * (reduceMotion.current ? 0 : 0.02)
    const targetZ = zeroGravity
      ? baseZ + Math.cos(motionTime * (0.21 + (index % 3) * 0.03) + phase) * (reduceMotion.current ? 0 : 1.05) + targetDepth
      : loopZ + targetDepth
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, targetX, 0.055)
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, targetY, 0.055)
    group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, targetZ, 0.055)
    const edgeFade = loopPosition < 0.08
      ? THREE.MathUtils.smoothstep(loopPosition, 0, 0.08)
      : loopPosition > 0.92
        ? THREE.MathUtils.smoothstep(1 - loopPosition, 0, 0.08)
        : 1
    group.current.visible = edgeFade > 0.01
    const targetScale = isHover ? 1.12 : 1
    group.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08)
    if (zeroGravity) {
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, Math.sin(motionTime * 0.22 + phase) * (reduceMotion.current ? 0 : 0.18), 0.035)
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, Math.sin(motionTime * 0.16 + phase) * (reduceMotion.current ? 0 : 0.32), 0.035)
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, Math.sin(motionTime * 0.19 + phase * 0.7) * (reduceMotion.current ? 0 : 0.16), 0.035)
    } else {
      group.current.lookAt(0, group.current.position.y, 0)
      group.current.rotateY(Math.PI)
    }

    // curve only when this album is near left/right screen edges (front only)
    const world = new THREE.Vector3()
    group.current.getWorldPosition(world)
    const edgeFactor = THREE.MathUtils.clamp((Math.abs(world.x) - radius * 0.62) / (radius * 0.38), 0, 1)
    const front = frontMesh.current
    if (front) {
      const pos = front.geometry.attributes.position
      const flatPos = flatGeo.attributes.position
      const curvPos = curvedGeo.attributes.position
      for (let i = 0; i < pos.count; i++) {
        pos.setZ(i, THREE.MathUtils.lerp(flatPos.getZ(i), curvPos.getZ(i), edgeFactor))
      }
      pos.needsUpdate = true
      front.geometry.computeVertexNormals()
    }

    const o = (isHover ? 1 : 0.94) * edgeFade
    if (matFront.current) matFront.current.opacity = THREE.MathUtils.lerp(matFront.current.opacity, o, 0.08)
    if (matBack.current) matBack.current.opacity = THREE.MathUtils.lerp(matBack.current.opacity, o, 0.08)
  })

  return (
    <group ref={group} position={[baseX, baseY, baseZ]}>
      {/* front face - curves only near left/right edges */}
      <mesh
        ref={frontMesh}
        geometry={frontGeo}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(index) }}
        onPointerOut={() => setHovered(null)}
        onClick={(e) => { e.stopPropagation(); if (onSelectProject) onSelectProject(project); else window.open(project.href, '_blank', 'noopener,noreferrer') }}
      >
        {tex ? (
          <meshBasicMaterial ref={matFront} map={tex} toneMapped={false} transparent opacity={0.94} side={THREE.FrontSide} />
        ) : (
          <meshBasicMaterial ref={matFront} color={isHover ? '#ff295e' : '#171717'} transparent opacity={0.95} side={THREE.FrontSide} />
        )}
      </mesh>
      {/* back face - always flat, same image (flipped to read correctly from behind) */}
      <mesh
        geometry={backGeo}
        rotation={[0, Math.PI, 0]}
        position={[0, 0, -0.01]}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(index) }}
        onPointerOut={() => setHovered(null)}
        onClick={(e) => { e.stopPropagation(); if (onSelectProject) onSelectProject(project); else window.open(project.href, '_blank', 'noopener,noreferrer') }}
      >
        {tex ? (
          <meshBasicMaterial ref={matBack} map={tex} toneMapped={false} transparent opacity={0.94} side={THREE.FrontSide} />
        ) : (
          <meshBasicMaterial ref={matBack} color={isHover ? '#ff295e' : '#171717'} transparent opacity={0.95} side={THREE.FrontSide} />
        )}
      </mesh>
    </group>
  )
}

function Ring({ projects, hovered, setHovered, scrollOffset, onSelectProject, zeroGravity }) {
  const ring = useRef()
  const { viewport } = useThree()
  const radius = Math.max(2.1, Math.min(3.2, viewport.width * 0.28))
  const cardScale = viewport.width < 8 ? 0.68 : viewport.width < 11 ? 0.82 : 1
  const reduceMotion = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const progressRef = useRef(0)

  useFrame((_, delta) => {
    if (!ring.current) return
    if (!reduceMotion.current && !zeroGravity) {
      const speed = hovered === null ? 0.016 : 0.006
      progressRef.current = THREE.MathUtils.euclideanModulo(
        progressRef.current + delta * speed + scrollOffset.current * 0.16,
        1,
      )
    }
    ring.current.rotation.y = THREE.MathUtils.lerp(ring.current.rotation.y, zeroGravity ? 0 : ring.current.rotation.y, 0.025)
    scrollOffset.current *= Math.pow(0.055, delta)
  })

  return (
    <group ref={ring}>
      {projects.map((p, i) => (
        <ProjectCard key={`${p._key || p.slug || p.title}-${i}`} project={p} index={i} total={projects.length} radius={radius} cardScale={cardScale} hovered={hovered} setHovered={setHovered} onSelectProject={onSelectProject} zeroGravity={zeroGravity} progressRef={progressRef} />
      ))}
    </group>
  )
}

function SceneContent({ projects, hovered, setHovered, pointer, setModelHovered, scrollOffset, dark, onSelectProject, zeroGravity }) {
  const { camera } = useThree()
  const modelGroup = useRef()
  const dragging = useRef(false)
  const last = useRef({ x: 0, y: 0 })
  const rot = useRef({ x: 0, y: 0 })
  const velocity = useRef({ x: 0, y: 0 })
  const autoSpin = useRef(0)
  const reduceMotion = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const onMove = (e) => {
      if (!dragging.current) return
      const x = e.clientX ?? (e.touches && e.touches[0]?.clientX) ?? 0
      const y = e.clientY ?? (e.touches && e.touches[0]?.clientY) ?? 0
      const dx = x - last.current.x
      const dy = y - last.current.y
      last.current = { x, y }
      velocity.current.y = dx * 0.005
      velocity.current.x = dy * 0.005
      rot.current.y += velocity.current.y
      rot.current.x += velocity.current.x
      rot.current.x = Math.max(-1.1, Math.min(1.1, rot.current.x))
    }
    const onUp = () => { dragging.current = false }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('touchmove', onMove, { passive: true })
    window.addEventListener('touchend', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('touchend', onUp)
    }
  }, [])

  useFrame((_, delta) => {
    if (!modelGroup.current) return
    if (!dragging.current) {
      if (!reduceMotion.current) autoSpin.current -= delta * (zeroGravity ? 0.08 : 0.12)
      velocity.current.x *= 0.92
      velocity.current.y *= 0.92
      rot.current.y += velocity.current.y
      rot.current.x += velocity.current.x * 0.5
      rot.current.x = THREE.MathUtils.lerp(rot.current.x, 0, 0.02)
      rot.current.y = THREE.MathUtils.lerp(rot.current.y, pointer.current.x * 0.12, 0.018)
    }
    modelGroup.current.rotation.y = autoSpin.current + rot.current.y
    modelGroup.current.rotation.x = rot.current.x - pointer.current.y * 0.08
  })

  return (
    <>
      <hemisphereLight args={[dark ? '#cbd8ff' : '#ffffff', dark ? '#15151d' : '#77717a', dark ? 0.9 : 1.15]} />
      <ambientLight intensity={dark ? 0.25 : 0.3} />
      <directionalLight position={[3, 5, 4]} intensity={dark ? 2 : 1.7} color="#ffffff" />
      <directionalLight position={[-4, 1, -3]} intensity={dark ? 0.8 : 0.7} color={dark ? '#8bb8ff' : '#ffd7e2'} />
      <pointLight position={[0, 1.4, 2.8]} intensity={dark ? 0.75 : 0.25} color={dark ? '#ff7397' : '#ffffff'} />
      {/* ring rendered after model by using renderOrder; model kept solid but albums use depthWrite false so they remain visible around/behind */}
      <Suspense fallback={null}>
        <Boundary fallback={null}>
        <group
          ref={modelGroup}
          onPointerOver={(e) => { e.stopPropagation(); setModelHovered(true) }}
          onPointerOut={() => { setModelHovered(false); pointer.current.set(0, 0) }}
          onPointerMove={(e) => { pointer.current.set(e.point.x * 0.6, e.point.y * 0.4) }}
          onPointerDown={(e) => { e.stopPropagation(); dragging.current = true; last.current = { x: e.clientX, y: e.clientY } }}
        >
          <Avatar zeroGravity={zeroGravity} />
        </group>
        </Boundary>
      </Suspense>
      <Ring projects={projects} hovered={hovered} setHovered={setHovered} scrollOffset={scrollOffset} onSelectProject={onSelectProject} zeroGravity={zeroGravity} />
      <ContactShadows position={[0, -1.75, 0]} opacity={dark ? 0.12 : 0.28} scale={9} blur={2.6} far={3} color={dark ? '#ffffff' : '#000000'} />
    </>
  )
}

export default function WorkScene({ projects, dark = false, onSelectProject, zeroGravity = false }) {
  const [hovered, setHovered] = useState(null)
  const [modelHovered, setModelHovered] = useState(false)
  const pointer = useRef(new THREE.Vector2(0, 0))
  const scrollOffset = useRef(0)
  const wrapRef = useRef(null)
  const active = hovered !== null ? projects[hovered] : null

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const onWheel = (e) => {
      e.preventDefault()
      const delta = e.deltaY || e.deltaX
      const normalized = THREE.MathUtils.clamp(delta, -120, 120)
      scrollOffset.current += normalized * 0.00038
    }
    let touchStartY = 0
    let touchStartX = 0
    const onTouchStart = (e) => {
      const touch = e.touches[0]
      if (!touch) return
      touchStartY = touch.clientY
      touchStartX = touch.clientX
    }
    const onTouchMove = (e) => {
      const touch = e.touches[0]
      if (!touch) return
      const dy = touchStartY - touch.clientY
      const dx = touchStartX - touch.clientX
      const delta = Math.abs(dy) > Math.abs(dx) ? dy : dx
      scrollOffset.current += THREE.MathUtils.clamp(delta * 0.00045, -0.018, 0.018)
      touchStartY = touch.clientY
      touchStartX = touch.clientX
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchmove', onTouchMove, { passive: true })
    return () => {
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchmove', onTouchMove)
    }
  }, [])

  return (
    <div ref={wrapRef} className="relative h-full w-full" role="img" aria-label="Interactive 3D portfolio gallery">
      <Canvas
        camera={{ position: [0, 0.05, 6.8], fov: 40 }}
        dpr={[1, window.innerWidth < 800 ? 1.25 : 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <SceneContent projects={projects} hovered={hovered} setHovered={setHovered} pointer={pointer} setModelHovered={setModelHovered} scrollOffset={scrollOffset} dark={dark} onSelectProject={onSelectProject} zeroGravity={zeroGravity} />
      </Canvas>

      <div className="pointer-events-none absolute bottom-[12%] left-1/2 z-20 -translate-x-1/2 text-center">
        <p className="label text-grey transition-opacity duration-300">
          {active
            ? `${active.category} / ${active.year}`
            : (modelHovered ? 'Drag to rotate avatar' : 'Scroll to rotate albums / Drag avatar')}
        </p>
        {active && (
          <p className="mt-2 font-display text-[clamp(16px,2vw,30px)] font-bold tracking-[-0.02em] text-fg transition-all duration-300">
            {active.title}
          </p>
        )}
      </div>
    </div>
  )
}
