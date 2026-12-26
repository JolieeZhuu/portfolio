// components/CameraLogger.tsx
import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import * as THREE from 'three'

export function CameraLogger() {
  const { camera, controls } = useThree()

  useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== 'p') return
            const target = (controls as any)?.target ?? new THREE.Vector3()
            const round = (v: THREE.Vector3) => v.toArray().map((n) => +n.toFixed(2))
            console.log(JSON.stringify({ pos: round(camera.position), target: round(target) }))
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
  }, [camera, controls])

  return null
}