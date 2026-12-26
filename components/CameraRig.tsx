// components/CameraRig.tsx
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

import { Shot } from '@/lib/shots'

export function CameraRig({ shot }: { shot: Shot | null }) {
    const { camera, controls } = useThree() as any
    const goal = useRef<{ pos: THREE.Vector3; target: THREE.Vector3 } | null>(null)

    // whenever the shot changes, set a new destination
    useEffect(() => {
        if (!shot) return
        goal.current = { pos: new THREE.Vector3(...shot.pos), target: new THREE.Vector3(...shot.target) }
    }, [shot])

    // every frame, move a little closer to the destination
    useFrame((_, dt) => {
        if (!goal.current || !controls) return
        const k = 1 - Math.exp(-dt * 3)          // smooth ease; raise 3 for faster flights
        camera.position.lerp(goal.current.pos, k)
        controls.target.lerp(goal.current.target, k)
        controls.update()

        // close enough: stop, so OrbitControls is fully in charge again
        if (camera.position.distanceTo(goal.current.pos) < goal.current.pos.length() * 0.0005) {
            goal.current = null
        }
    })

    return null
}