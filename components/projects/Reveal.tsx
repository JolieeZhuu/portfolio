// components/projects/Reveal.tsx
'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'

const ease = [0.2, 0.8, 0.2, 1] as const

export default function Reveal({ index, children }: { index: number; children: ReactNode }) {
  const column = index % 3

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
      whileInView={{
        opacity: 1, y: 0, filter: 'blur(0px)',
        transition: { duration: 3, delay: column * 0.3, ease },   // ripple delay only here
      }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{
        scale: 1.03,
        transition: { type: 'spring', stiffness: 300, damping: 20 },
    }}
      className="cursor-pointer"
    >
      {children}
    </motion.div>
  )
}