import { motion } from 'framer-motion'
import { GradientLine } from '../components/GradientLine'
import { useLanguage } from '../i18n/LanguageContext'

export function SkillsSection() {
  const { t } = useLanguage()
  const { skills } = t

  return (
    <section
      id="skills"
      className="relative px-4 sm:px-8 md:px-12 lg:px-20 py-12 md:py-32 overflow-hidden"
    >
      {/* Glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '10%',
          left: '-8%',
          width: '45%',
          height: '55%',
          background: 'radial-gradient(ellipse, rgba(0, 210, 200, 0.06) 0%, transparent 68%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Header */}
      <div className="relative z-10 mb-10 md:mb-14 max-w-3xl">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.3em] text-white/55 font-light mb-3"
        >
          {skills.kicker}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-bold uppercase text-white leading-none tracking-tight"
          style={{ fontSize: 'clamp(2rem, 5vw, 5rem)' }}
        >
          {skills.heading}
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{ originX: 0 }}
          className="mt-3 mb-6 max-w-[160px]"
        >
          <GradientLine thickness={2} />
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/65 font-light leading-relaxed"
          style={{ fontSize: 'clamp(0.85rem, 1.3vw, 0.98rem)' }}
        >
          {skills.intro}
        </motion.p>
      </div>

      {/* Results highlight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-4xl mb-10 md:mb-14 flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-10 pb-8 border-b border-white/10"
      >
        <div className="flex items-baseline gap-3 md:gap-5">
          <span
            className="font-bold text-white/30 leading-none"
            style={{ fontSize: 'clamp(2rem, 6vw, 4.5rem)' }}
          >
            {skills.results.from}
          </span>
          <span className="text-white/30 text-xl md:text-3xl" aria-hidden="true">
            →
          </span>
          <span
            className="font-bold text-white leading-none"
            style={{ fontSize: 'clamp(3rem, 10vw, 7.5rem)' }}
          >
            {skills.results.to}
          </span>
        </div>
        <div className="flex flex-col gap-1 sm:pb-2 max-w-xs">
          <span className="text-xs uppercase tracking-[0.3em] text-white/55 font-light">
            {skills.results.label}
          </span>
          <p className="text-white/55 font-light leading-relaxed text-sm">
            {skills.results.detail}
          </p>
        </div>
      </motion.div>

      {/* Groups */}
      <div className="relative z-10 max-w-4xl">
        {skills.groups.map((group, i) => (
          <motion.div
            key={group.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className="flex items-start gap-5 md:gap-8 py-7 md:py-9 border-b border-white/8 group"
          >
            <span
              className="font-bold text-white/15 group-hover:text-white/25 transition-colors duration-300 flex-shrink-0 leading-none select-none"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 3.5rem)' }}
            >
              {String(i + 1).padStart(2, '0')}
            </span>

            <div className="flex flex-col gap-3 pt-0.5">
              <span
                className="font-bold uppercase text-white tracking-tight leading-none"
                style={{ fontSize: 'clamp(1rem, 2vw, 1.6rem)' }}
              >
                {group.name}
              </span>
              <p
                className="text-white/55 font-light leading-relaxed"
                style={{ fontSize: 'clamp(0.8rem, 1.3vw, 0.95rem)' }}
              >
                {group.description}
              </p>
              <ul className="flex flex-wrap gap-2 mt-1" aria-label={group.name}>
                {group.tools.map((tool) => (
                  <li
                    key={tool}
                    className="text-xs uppercase tracking-widest font-light text-white/80 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.03]"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
