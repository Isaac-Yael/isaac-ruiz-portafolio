import { motion } from 'framer-motion'
import { skillCategories, type Tool } from '../data/skills'
import { GradientLine } from '../components/GradientLine'
import { SectionHeader } from '../components/SectionHeader'
import { useLanguage } from '../i18n/LanguageContext'
import { imgUrl } from '../utils/imgUrl'

function ToolMeter({ tool, index }: { tool: Tool; index: number }) {
  const { t } = useLanguage()
  const levelLabel =
    tool.level >= 90 ? t.skills.levels.expert : tool.level >= 80 ? t.skills.levels.advanced : t.skills.levels.proficient

  return (
    <li className="flex items-center gap-3 md:gap-4">
      <img
        src={imgUrl(tool.logo)}
        alt=""
        width={40}
        height={40}
        loading="lazy"
        className="w-10 h-10 rounded-[10px] flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-2 mb-1.5">
          <span className="text-white font-medium text-sm uppercase tracking-wider truncate">{tool.name}</span>
          <span className="text-[11px] font-light uppercase tracking-widest text-white/50 flex-shrink-0">
            {levelLabel} · <span className="text-white/85 font-medium">{tool.level}%</span>
          </span>
        </div>
        <div
          role="meter"
          aria-label={tool.name}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={tool.level}
          className="relative h-2 rounded-full bg-white/10 overflow-hidden"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${tool.level}%` }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 1.1, delay: 0.1 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, ${tool.color}66 0%, ${tool.color} 100%)`,
              boxShadow: `0 0 10px ${tool.color}88`,
            }}
          />
          {/* marcas del medidor */}
          {[25, 50, 75].map((p) => (
            <span key={p} className="absolute top-0 bottom-0 w-px bg-black/40" style={{ left: `${p}%` }} />
          ))}
        </div>
      </div>
    </li>
  )
}

export function SkillsSection() {
  const { t, lang } = useLanguage()
  const { skills } = t

  return (
    <section
      id="skills"
      className="relative px-4 sm:px-8 md:px-12 lg:px-20 py-12 md:py-24 overflow-hidden"
      style={{ background: '#0A0918' }}
    >
      <div
        className="absolute pointer-events-none"
        style={{
          top: '5%',
          left: '-8%',
          width: '45%',
          height: '55%',
          background: 'radial-gradient(ellipse, rgba(0, 210, 200, 0.06) 0%, transparent 68%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Encabezado compacto + resultado */}
      <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end mb-10 md:mb-12">
        <SectionHeader heading={skills.heading} intro={skills.intro} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-7 lg:mb-14 lg:w-[340px]"
        >
          <div
            className="absolute pointer-events-none"
            style={{
              top: '-40%',
              right: '-20%',
              width: '70%',
              height: '90%',
              background: 'radial-gradient(ellipse, rgba(6, 182, 212, 0.14) 0%, transparent 70%)',
              filter: 'blur(30px)',
            }}
          />
          <div className="relative flex flex-col gap-3">
            {/* Número */}
            <div className="flex items-baseline gap-3">
              <span className="text-white/35 font-medium leading-none" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)' }}>
                {skills.results.from}
                <span className="mx-2" aria-hidden="true">→</span>
              </span>
              <span
                className="font-bold leading-[0.9] tracking-tight"
                style={{
                  fontSize: 'clamp(3.6rem, 9vw, 5.5rem)',
                  background: 'linear-gradient(90deg, #ffffff 0%, #A5F3FC 55%, #6EE7B7 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                {skills.results.to}
              </span>
            </div>
            <div className="max-w-[56px]">
              <GradientLine thickness={2} />
            </div>
            {/* Texto */}
            <span className="text-xs uppercase tracking-[0.25em] text-white/80 font-medium">
              {skills.results.label}
            </span>
            <p className="text-white/55 font-light leading-relaxed text-sm">{skills.results.detail}</p>
          </div>
        </motion.div>
      </div>

      {/* Categorías con medidores */}
      <div className="relative z-10 grid gap-3 md:gap-4 md:grid-cols-2">
        {skillCategories.map((cat, ci) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '40px' }}
            transition={{ duration: 0.5, delay: (ci % 2) * 0.08 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-6"
          >
            <h3 className="text-xs uppercase tracking-[0.3em] text-white/55 font-light mb-5">{cat.name[lang]}</h3>
            <ul className="flex flex-col gap-4">
              {cat.tools.map((tool, i) => (
                <ToolMeter key={tool.name} tool={tool} index={i} />
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
