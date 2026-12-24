import * as THREE from 'three'

export function makeXrayMaterial(map?: THREE.Texture | null) {
    return new THREE.ShaderMaterial({
        uniforms: {
            uColor: { value: new THREE.Color('#cfe8ff') }, // glow colour (silver-blue)
            uPower: { value: 10 },      // higher = thinner, sharper edge glow
            uIntensity: { value: 3 },  // overall brightness
            uMap: { value: map ?? null },
            uUseMap: { value: map ? 1 : 0 },
        },
        vertexShader: /* glsl */ `
            varying vec3 vNormal;
            varying vec3 vView;
            varying vec2 vUv;
            void main() {
                vUv = uv;
                vec4 mv = modelViewMatrix * vec4(position, 1.0);
                vNormal = normalize(normalMatrix * normal);  // which way the surface faces
                vView = normalize(-mv.xyz);                  // direction toward the camera
                gl_Position = projectionMatrix * mv;
            }
        `,
        fragmentShader: /* glsl */ `
            uniform vec3 uColor;
            uniform float uPower, uIntensity, uUseMap;
            uniform sampler2D uMap;
            varying vec3 vNormal;
            varying vec3 vView;
            varying vec2 vUv;
            void main() {
                // 0 when facing the camera, 1 at the edges
                float edge = 1.0 - abs(dot(normalize(vNormal), normalize(vView)));
                edge = pow(edge, uPower);
                // faint hint of the original texture (petal veins)
                float tex = uUseMap > 0.5 ? dot(texture2D(uMap, vUv).rgb, vec3(0.3, 0.59, 0.11)) : 1.0;
                float glow = (edge + 0.06 + tex * 0.1) * uIntensity;
                gl_FragColor = vec4(uColor * glow, 1.0);
            }
        `,
        transparent: false, // intersections of stem/buds are not showing
        depthWrite: false, // lets back petals show through front ones
        side: THREE.DoubleSide, // draw both sides of each petal
        blending: THREE.AdditiveBlending, // overlaps add up = brighter, like x-ray film
    })
}