import { motion } from 'framer-motion'
import { GradientLine } from './GradientLine'

interface SectionHeaderProps {
  kicker: string
  heading: string
  intro?: string
}

export function SectionHeader({ kicker, heading, intro }: SectionHeaderProps) {
  return (
    <div className="relative z-10 mb-10 md:mb-14 max-w-3xl">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-xs uppercase tracking-[0.3em] text-white/55 font-light mb-3"
      >
        {kicker}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="font-bold uppercase text-white leading-none tracking-tight"
        style={{ fontSize: 'clamp(2rem, 5vw, 5rem)' }}
      >
        {heading}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
        style={{ originX: 0 }}
        className="mt-3 max-w-[180px]"
      >
        <GradientLine thickness={2} />
      </motion.div>
      {intro && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-white/65 font-light leading-relaxed"
          style={{ fontSize: 'clamp(0.85rem, 1.3vw, 0.98rem)' }}
        >
          {intro}
        </motion.p>
      )}
    </div>
  )
}
