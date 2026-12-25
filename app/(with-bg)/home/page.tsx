'use client'

import { useState } from 'react'
import OverviewCard from '@/components/overview-cards/OverviewCard'
import { SectionKey } from '@/components/overview-cards/OverviewCard'
import FlowerModel from '@/components/FlowerModel'

export default function Home() {
    const [active, setActive] = useState<SectionKey | null>(null)

    return (
        active ? (
            <div className='flex h-dvh w-full justify-between'>
                <FlowerModel onSelect={setActive} interactive={!active} />
                <OverviewCard active={active} onChange={setActive} onClose={() => setActive(null)} />
            </div>
        ) : (
            <div className='h-dvh w-full'>
                <FlowerModel onSelect={setActive} interactive={!active} />
            </div>
        )
    )
};