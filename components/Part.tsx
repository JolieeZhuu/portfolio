import { useFrame } from '@react-three/fiber'
import { ThreeElements } from '@react-three/fiber'
import * as THREE from 'three'
import { useMemo } from 'react';

export default function Part({ geometry, real, xray, active, ...events }: {
  geometry: THREE.BufferGeometry; real: THREE.Material; xray: THREE.ShaderMaterial; active: boolean
} & ThreeElements['mesh']) {
  // a see-through copy of the real material that we can fade
  const fade = useMemo(() => {
    const m = (real as THREE.MeshStandardMaterial).clone()
    m.transparent = true
    m.opacity = 0
    return m
  }, [real])

  useFrame((_, dt) => {
    const target = active ? 1 : 0
    fade.opacity += (target - fade.opacity) * Math.min(1, dt * 8)  // ease toward target
    xray.uniforms.uIntensity.value = 1.1 * (1 - fade.opacity * 0.85)
  })

  return (
    <group>
      <mesh geometry={geometry} material={xray} {...events} />
      <mesh geometry={geometry} material={fade} raycast={() => null} />  {/* never steals the hover */}
    </group>
  )
}