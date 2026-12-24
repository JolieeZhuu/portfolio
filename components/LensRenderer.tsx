// components/LensRenderer.tsx
import { useFrame, useThree } from '@react-three/fiber'
import type { MotionValue } from 'motion/react'
import * as THREE from 'three'

function setLook(scene: THREE.Scene, look: 'xray' | 'real') {
  scene.traverse((o) => {
    const mesh = o as THREE.Mesh
    if (mesh.userData?.[look]) mesh.material = mesh.userData[look]
  })
}

export function LensRenderer({ x, y, size }: {
    x: MotionValue<number>; y: MotionValue<number>; size: MotionValue<number>
}) {
    const { gl, scene, camera, size: view } = useThree()

    useFrame(() => {
        gl.autoClear = false

        // pass 1: x-ray everywhere
        gl.setScissorTest(false)
        gl.clear()
        setLook(scene, 'xray')
        gl.render(scene, camera)

        // pass 2: real flower inside the box
        const s = size.get()
        if (s > 1) {
            gl.setScissorTest(true)
            // WebGL counts y from the BOTTOM, your box counts from the top
            gl.setScissor(x.get(), view.height - y.get() - s, s, s)
            gl.clear()
            setLook(scene, 'real')
            gl.render(scene, camera)
            gl.setScissorTest(false)
        }
    }, 1)   // the 1 means "I handle rendering myself"

    return null
}