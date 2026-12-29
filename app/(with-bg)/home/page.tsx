'use client'

import { useState } from 'react'
import OverviewCard from '@/components/overview-cards/OverviewCard'
import { SectionKey } from '@/components/overview-cards/OverviewCard'
import FlowerModel from '@/components/FlowerModel'
import { AnimatePresence, motion } from 'motion/react'

export default function Home() {
    const [active, setActive] = useState<SectionKey | null>(null)
    // we can't do a ternary operator here because it just remounts the flower model

    return (
        <div className="relative h-dvh w-full overflow-hidden">
            <div className={`h-dvh transition-[width] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${active ? 'md:w-1/2 w-0' : 'w-full'}`}>
                <FlowerModel onSelect={setActive} interactive={!active} active={active} />
            </div>
            {/* slide in slide out the overview panel */}
            <AnimatePresence>
                {
                    active && (
                        <motion.aside
                            key="overview"
                            className='absolute inset-y-0 right-0 md:w-1/2 w-full'
                            initial={{ x: '100%', opacity: 0 }} // starting point
                            animate={{ x: 0, opacity: 1 }} // destination
                            exit={{ x: '100%', opacity: 0 }} // where it goes when removed
                            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                        >
                            <OverviewCard active={active} onChange={setActive} onClose={() => setActive(null)} />
                        </motion.aside>
                    )
                }
            </AnimatePresence>
        </div>
    )
};