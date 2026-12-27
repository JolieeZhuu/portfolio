// components/BoxAnchor.tsx
import { useFrame, useThree } from '@react-three/fiber'
import { useMemo } from 'react'
import * as THREE from 'three'
import type { MotionValue } from 'motion/react'
import type { Vec3 } from '@/lib/shots'

export function BoxAnchor({ anchor, cursorX, cursorY }: {
  anchor: Vec3 | null | undefined
  cursorX: MotionValue<number>
  cursorY: MotionValue<number>
}) {
  const { camera, size } = useThree()
  const v = useMemo(() => new THREE.Vector3(), [])

  useFrame(() => {
    if (!anchor) return
    // turn the 3D point into a 2D spot on the canvas
    v.set(...anchor).project(camera)
    cursorX.set(((v.x + 1) / 2) * size.width)
    cursorY.set(((1 - v.y) / 2) * size.height)
  })

  return null
}