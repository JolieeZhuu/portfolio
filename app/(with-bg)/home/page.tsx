'use client'

import { useRef, type PointerEvent } from 'react'
import Image from 'next/image'
import { motion, useMotionTemplate, useSpring, useTransform } from 'motion/react'
import xrayFlower from '../../images/xray_flower_aligned.png'
import glassFlower from '../../images/glass_flower_aligned.png'
import { white } from 'next/dist/lib/picocolors';

const SMALL = 20 // circle radius just outside the flower
const LARGE = 150 // circle radius over the flower

const follow = { stiffness: 400, damping: 40 }
const grow = { stiffness: 200, damping: 22 }

export default function Home() {
    const flowerRef = useRef<HTMLDivElement>(null);

    const cursorX = useSpring(0, follow); // let's x and y change gradually (really cool!)
    const cursorY = useSpring(0, follow);
    const radius = useSpring(0, grow);
    const r = useTransform(radius, (v) => Math.max(0, v));

    const size = useTransform(() => r.get() * 2) // when radius, cursorX, or cursorY changes, so does your size, x, and y
    const x = useTransform(() => cursorX.get() - size.get() / 2);
    const y = useTransform(() => cursorY.get() - size.get() / 2);

    // MASKS ------------
    const inside = 'linear-gradient(black, black)'; // acts as an inner mask to show real flower
    // one for base, one for inner mask; we take the subtractive set (everything excluding the inner mask) to display the x-ray flower
    const outside = 'linear-gradient(black, black), linear-gradient(black, black)'; 

    // STYLING (transitions between numbers smoothly) ------------
    const maskPositionInside = useMotionTemplate`${x}px ${y}px`; // define where the mask starts (using top left corner)
    const maskSizeInside = useMotionTemplate`${size}px ${size}px`; // define size of the mask (square)

    const maskPositionOutside = useMotionTemplate`clamp(-${size}px, ${x}px, 100% + ${size}px) clamp(-${size}px, ${y}px, 100% + ${size}px), 0px 0px`; 
    const maskSizeOutside = useMotionTemplate`${size}px ${size}px, 100% 100%`;

    const borderOpacity = useTransform(size, [0, 40], [0, 1]); // so the mask is transparent?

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

    return (
        <main
            className="flex h-dvh items-center justify-center overflow-hidden"
            onPointerEnter={(e) => {
                track(e, true)
                radius.set(SMALL)
            }}
            onPointerMove={(e) => track(e)}
            onPointerLeave={() => radius.set(0)}
        >
            <div
                ref={flowerRef}
                className="relative aspect-[1954/3400] h-[calc(100dvh-10rem)]"
                onPointerEnter={() => radius.set(LARGE)}
                onPointerLeave={() => radius.set(SMALL)}
            >
                <motion.div
                    className="absolute inset-0"
                    style={{ maskImage: outside, maskRepeat: 'no-repeat', maskComposite: 'exclude', maskSize: maskSizeOutside, maskPosition: maskPositionOutside }}
                    >
                    <Image src={xrayFlower} alt="" fill sizes="60vh" loading="eager" />
                </motion.div>

                <motion.div
                    className="absolute inset-0"
                    style={{ maskImage: inside, maskRepeat: 'no-repeat', maskSize: maskSizeInside, maskPosition: maskPositionInside, opacity: borderOpacity }}
                >
                    <Image src={glassFlower} alt="" fill sizes="60vh" loading="eager" />
                </motion.div>

                <motion.div
                    className="absolute pointer-events-none"
                    style={{ border: '1px solid white', left: x, top: y, width: size, height: size }}
                />
            </div>
        </main>
    )
}