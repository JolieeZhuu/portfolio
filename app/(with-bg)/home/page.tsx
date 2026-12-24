'use client'

import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { useGLTF, OrbitControls, Environment, Center, Bounds } from '@react-three/drei'
import { Model } from '@/components/Lilies'
import { FiPlus } from "react-icons/fi"

import { useRef, useState, type PointerEvent } from 'react'
import { motion, useSpring, useTransform } from 'motion/react'
import { LensRenderer } from '@/components/LensRenderer'

const SMALL = 20 // circle radius just outside the flower
const LARGE = 100 // circle radius over the flower

const follow = { stiffness: 400, damping: 40 }
const grow = { stiffness: 200, damping: 22 }

const MODEL_PATH = '/models/lilies.glb'

// originally used to test out loading the model
// function Model() {
//     const { scene, nodes } = useGLTF(MODEL_PATH)
//     console.log(Object.keys(nodes)) // glb file should have labels for the components of model
//     return <primitive object={scene}/>
// }

useGLTF.preload(MODEL_PATH)

export default function Home() {
    const [hoverLabel, setHoverLabel] = useState<string>("")

    const flowerRef = useRef<HTMLDivElement>(null);

    const cursorX = useSpring(0, follow); // let's x and y change gradually (really cool!)
    const cursorY = useSpring(0, follow);
    const radius = useSpring(0, grow);
    const r = useTransform(radius, (v) => Math.max(0, v));

    const size = useTransform(() => r.get() * 2) // when radius, cursorX, or cursorY changes, so does your size, x, and y
    const x = useTransform(() => cursorX.get() - size.get() / 2);
    const y = useTransform(() => cursorY.get() - size.get() / 2);

    // with respect to the x and y placements, alter the positions of icon and text

    // keep track of cursor and update cursorX and cursorY accordingly
    const track = (e: PointerEvent, jump = false) => {
        const box = flowerRef.current?.getBoundingClientRect(); // determines the hitbox of the flower
        if (!box) return
            const px = e.clientX - box.left;
            const py = e.clientY - box.top;
            if (jump) {
                cursorX.jump(px);
                cursorY.jump(py);
            } else {
                cursorX.set(px);
                cursorY.set(py);
        }
    }

    // passed to child props to determine what flower component user is hovered over
    const handleLabelChange = (label: string) => {
        setHoverLabel(label);
    }

    return (
        <main
            className="flex h-dvh w-full items-center justify-center overflow-hidden"
            onPointerEnter={(e) => {
                track(e, true) // jump straight to the cursor on entry, no slide-in
                radius.set(SMALL)
            }}
            onPointerMove={(e) => track(e)}
            onPointerLeave={() => radius.set(0)}
        >
            <div
                ref={flowerRef}
                className="relative h-dvh w-full"
                onPointerEnter={() => radius.set(LARGE)}
                onPointerLeave={() => radius.set(SMALL)}
            >
                <Canvas className="absolute inset-0" camera={{ position: [0, 1, 4], fov: 50 }}>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} />
                    <Environment preset="warehouse" />
                    <Suspense fallback={null}>
                    <Bounds fit clip observe margin={1.2} maxDuration={0}>
                        <Center>
                            <group rotation={[0, Math.PI / 4, 0]}>   {/* [tilt forward/back, turn left/right, roll sideways] */}
                            <Model onSendHoverLabel={handleLabelChange}/>
                            </group>
                        </Center>
                    </Bounds>
                    </Suspense>
                    <LensRenderer x={x} y={y} size={size} />
                    <OrbitControls
                        makeDefault
                        enablePan={false}
                        enableZoom
                        minDistance={100} // bro this zoom in zoom out doesn't work
                        maxDistance={70}
                        minPolarAngle={Math.PI / 3} // limit tilting up/down
                        maxPolarAngle={Math.PI / 1.8}
                    />
                </Canvas>

                <motion.div
                    className="absolute pointer-events-none"
                    style={{ border: '1px solid white', left: x, top: y, width: size, height: size }}
                >
                    <div className="grid w-full h-full place-items-end p-2">
                        <FiPlus className='text-white size-8'/>
                    </div>
                    <div className="text-white">{hoverLabel}</div>
                </motion.div>
            </div>
        </main>
    )
};
