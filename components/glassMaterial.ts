import * as THREE from 'three'

export function makeGlassMaterial(orig: THREE.MeshStandardMaterial) {
  return new THREE.MeshPhysicalMaterial({
    // keep the original colours
    map: orig.map,
    color: orig.color.clone(),
    normalMap: orig.normalMap,

    // glass
    roughness: 0.001,
    transmission: 0.65,        // 0 = solid, 1 = fully see-through glass
    thickness: 1.2,         // how much it bends light (see note below)
    ior: 1.52,
    attenuationColor: orig.color.clone(), // Tints light passing through the petals
    attenuationDistance: 1.5,
    clearcoat: 1,             // glossy outer layer
    clearcoatRoughness: 0.7,
    iridescence: 0.85,  
    iridescenceIOR: 1.3,
    reflectivity: 0.9,

    // soft glow in the flower's own colours = less heavy pigment
    emissive: orig.color.clone(),
    emissiveMap: orig.map,
    emissiveIntensity: 1,

    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
  })
}