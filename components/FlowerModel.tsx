'use client'

import { SectionKey } from "./overview-cards/OverviewCard"
import { Info } from "lucide-react"

import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { useGLTF, OrbitControls, Environment, Center, Bounds } from '@react-three/drei'
import { Model } from '@/components/Lilies'
import { FiPlus } from "react-icons/fi"

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { motion, useSpring, useTransform } from 'motion/react'
import { LensRenderer } from '@/components/LensRenderer'
import DiagonalLine from '@/components/DiagonalLine'
import { CameraLogger } from "./CameraLogger"
import { CameraRig } from "./CameraRig"
import { DEFAULT_SHOT, SHOTS } from "@/lib/shots"
import { BoxAnchor } from "./BoxAnchor"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const SMALL = 0 // circle radius just outside the flower
const LARGE = 100 // circle radius over the flower
const FOCUS = 150

const follow = { stiffness: 400, damping: 40 }
const grow = { stiffness: 200, damping: 22 }

export type Side = { 
    h: 'left' | 'right'
    v: 'top' | 'bottom'
}

const MODEL_PATH = '/models/lilies.glb'

useGLTF.preload(MODEL_PATH)

export default function FlowerModel({ onSelect, active, interactive = true }: {
  onSelect: (key: SectionKey) => void
  active: SectionKey | null
  interactive?: boolean
}) {
    const [hoverLabel, setHoverLabel] = useState<string>("") // passed to child component
    const shrinkTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
    const [side, setSide] = useState<Side>({ h: 'left', v: 'top' })

    const flowerRef = useRef<HTMLDivElement>(null)

    const cursorX = useSpring(0, follow) // let's x and y change gradually (really cool!)
    const cursorY = useSpring(0, follow)
    const radius = useSpring(0, grow)
    const r = useTransform(radius, (v) => Math.max(0, v))

    const size = useTransform(() => r.get() * 2) // when radius, cursorX, or cursorY changes, so does your size, x, and y
    const x = useTransform(() => cursorX.get() - size.get() / 2)
    const y = useTransform(() => cursorY.get() - size.get() / 2)

    // with respect to the x and y placements, alter the positions of icon and text

    // keep track of cursor and update cursorX and cursorY accordingly
    const track = (e: PointerEvent, jump = false) => {
        if (!interactive) return

        const box = flowerRef.current?.getBoundingClientRect() // determines the hitbox of the flower

        if (!box) return

        const px = e.clientX - box.left
        const py = e.clientY - box.top
        const h = px < box.width / 2 ? 'left' : 'right'
        const v = py < box.height / 2 ? 'top' : 'bottom'

        setSide((s) => (s.h === h && s.v === v ? s : { h, v}))
        
        if (jump) {
            cursorX.jump(px)
            cursorY.jump(py)
        } else {
            cursorX.set(px)
            cursorY.set(py)
        }
    }
    

    // passed to child props to determine what flower component user is hovered over
    const handleHoverChange = (label: string) => {
        if (!interactive) return
        
        if (shrinkTimer.current) clearTimeout(shrinkTimer.current)
        
        if (label) {
            setHoverLabel(label)
            radius.set(LARGE)
        } else {
            setHoverLabel('')
            // wait a moment before shrinking, in case mouse moves to different component
            shrinkTimer.current = setTimeout(() => radius.set(SMALL), 120)
        }
    }

    const handleActiveChange = (label: SectionKey) => {
        onSelect(label)
        console.log(label)
    }

    useEffect(() => {
        if (active) {
            radius.set(FOCUS)
            // setHoverLabel(SECTIONS[active].title)
        } else {
            radius.set(SMALL)
        }
    }, [active])

    return (
        <div
            className="flex h-dvh w-full items-center justify-center overflow-hidden"
            onPointerEnter={(e) => {
                if (!interactive) return
                track(e, true) // jump straight to the cursor on entry, no slide-in
                radius.set(SMALL)
            }}
            onPointerMove={(e) => {
                // if (!interactive) return
                track(e)
            }}
            onPointerLeave={() => {
                if (!interactive) return
                radius.set(0)
            }}
        >
            <div
                ref={flowerRef}
                className="relative h-dvh w-full"
            >
                <Canvas className="absolute inset-0" camera={{ position: [0, 1, 4], fov: 50 }}>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} />
                    <Environment preset="warehouse" />
                    <Suspense fallback={null}>
                        <Bounds fit clip observe margin={1.2} maxDuration={0}>
                            <Center>
                                <group rotation={[0, Math.PI / 4, 0]}>   {/* [tilt forward/back, turn left/right, roll sideways] */}
                                <Model onSendHoverLabel={handleHoverChange} onSendActiveLabel={handleActiveChange}/>
                                </group>
                            </Center>
                        </Bounds>
                    </Suspense>
                    <LensRenderer x={x} y={y} size={size} />
                    <OrbitControls
                        makeDefault
                        enablePan={false}
                        enableZoom={interactive}
                        minDistance={interactive ? 3000 : 6000}
                        maxDistance={interactive ? 13000 : 16000}
                        minPolarAngle={Math.PI / 3} // limit tilting up/down
                        maxPolarAngle={Math.PI / 1.8}
                    />
                    <CameraLogger />
                    <CameraRig shot={active ? SHOTS[active] : DEFAULT_SHOT} />
                    <BoxAnchor anchor={active ? SHOTS[active].anchor : null} cursorX={cursorX} cursorY={cursorY} />
                </Canvas>

                <motion.div
                    className="absolute pointer-events-none"
                    style={{ border: '1px solid white', left: x, top: y, width: size, height: size }}
                >
                    { hoverLabel && 
                        <>
                            <div
                                className={`grid h-full w-full p-2
                                ${side.h === 'left' ? 'justify-items-start' : 'justify-items-end'}
                                ${side.v === 'top' ? 'items-start' : 'items-end'}`}
                            >
                                <FiPlus className="size-8 text-white" />
                            </div>
                            {
                                interactive && <DiagonalLine h={side.h} v={side.v} label={hoverLabel}/>
                            }
                        </>
                    }
                </motion.div>

                {/* info dialog popup */}
                <Dialog>
                    <DialogTrigger render={<button
                            className="absolute top-5 left-5 z-10 text-white hover:text-zinc-400"
                            onClick={() => console.log('clicked')}
                        >
                            <Info/>
                        </button>
                    } />
                    <DialogContent className="sm:max-w-md bg-[#262626] border border-zinc-700 text-zinc-300 p-7">
                        <DialogHeader>
                            <DialogTitle className="text-zinc-300 text-lg">Info: Tips & Credits</DialogTitle>
                        </DialogHeader>
                        <div className="flex flex-col gap-7">
                            <div className="text-sm text-zinc-300">
                                Hover over anywhere on the flower to analyze by colour. If you want to learn more about a flower component, click on it. Hope you have fun interacting with my website!
                            </div>
                            <div className="text-sm text-zinc-300">
                                <h1 className="text-lg">Credits 
                                    <span className="text-zinc-500"> (3D model)</span>
                                </h1>
                                <a href="https://skfb.ly/6V9YF" className="underline hover:text-zinc-400">"Lilies" by sligocreatures</a>
                            </div>
                        </div>
                    </DialogContent>
                    </Dialog>
                )
                
            </div>
        </div>
    )
};