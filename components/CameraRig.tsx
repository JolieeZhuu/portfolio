// components/CameraRig.tsx
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { Shot } from '@/lib/shots'

export function CameraRig({ shot }: { shot: Shot | null }) {
  const { camera, controls } = useThree() as any
  const goal = useRef<{ pos: THREE.Vector3; target: THREE.Vector3 } | null>(null)
  const lastPos = useMemo(() => new THREE.Vector3(), [])
  const lastTarget = useMemo(() => new THREE.Vector3(), [])

  // new shot = new destination
  useEffect(() => {
    if (!shot) return
    goal.current = { pos: new THREE.Vector3(...shot.pos), target: new THREE.Vector3(...shot.target) }
  }, [shot])

  // 1. the user grabbed the controls: stop steering immediately
  useEffect(() => {
    if (!controls) return
    const cancel = () => { goal.current = null }
    controls.addEventListener('start', cancel)
    return () => controls.removeEventListener('start', cancel)
  }, [controls])

  useFrame((_, dt) => {
    if (!goal.current || !controls) return

    lastPos.copy(camera.position)
    lastTarget.copy(controls.target)

    const k = 1 - Math.exp(-dt * 3)
    camera.position.lerp(goal.current.pos, k)
    controls.target.lerp(goal.current.target, k)
    controls.update()

    const arrived =
      camera.position.distanceTo(goal.current.pos) < 1 &&
      controls.target.distanceTo(goal.current.target) < 1

    // 2. barely moved this frame = clamped by the limits, so give up
    const stuck =
      camera.position.distanceTo(lastPos) < 0.01 &&
      controls.target.distanceTo(lastTarget) < 0.01

    if (arrived || stuck) goal.current = null
  })

  return null
}