import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { designGroups } from '../data/design'
import { Lightbox } from '../components/Lightbox'
import { SectionHeader } from '../components/SectionHeader'
import { useLanguage } from '../i18n/LanguageContext'
import { imgUrl } from '../utils/imgUrl'

export function DesignSection() {
  const { t, lang } = useLanguage()
  const [open, setOpen] = useState<{ group: string; index: number } | null>(null)

  const openGroup = designGroups.find((g) => g.id === open?.group)

  return (
    <section
      id="diseno"
      className="relative px-4 sm:px-8 md:px-12 lg:px-20 py-12 md:py-32 overflow-hidden"
    >
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '10%',
          left: '-8%',
          width: '45%',
          height: '45%',
          background: 'radial-gradient(ellipse, rgba(120, 40, 220, 0.08) 0%, transparent 68%)',
          filter: 'blur(80px)',
        }}
      />

      <SectionHeader kicker={t.design.kicker} heading={t.design.heading} intro={t.design.intro} />

      <div className="relative z-10 flex flex-col gap-14 md:gap-20">
        {designGroups.map((group) => {
          const cols =
            group.pieces.length === 2
              ? 'grid-cols-2 max-w-3xl'
              : group.pieces.length === 3
                ? 'grid-cols-2 md:grid-cols-3 max-w-5xl'
                : 'grid-cols-2 lg:grid-cols-4'
          return (
            <div key={group.id}>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 mb-5 pb-4 border-b border-white/10"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/55 font-light mb-1.5">
                    {group.industry[lang]}
                  </p>
                  <h3
                    className="font-bold uppercase text-white leading-none tracking-tight"
                    style={{ fontSize: 'clamp(1.3rem, 2.8vw, 2.2rem)' }}
                  >
                    {group.clients}
                  </h3>
                </div>
                <p className="text-white/55 font-light text-sm leading-relaxed md:max-w-sm md:text-right">
                  {group.description[lang]}
                </p>
              </motion.div>

              <div className={`grid gap-3 md:gap-4 ${cols}`}>
                {group.pieces.map((piece, i) => (
                  <motion.button
                    key={piece.file}
                    type="button"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '60px' }}
                    transition={{ duration: 0.5, delay: Math.min(i * 0.07, 0.3) }}
                    onClick={() => setOpen({ group: group.id, index: i })}
                    aria-label={`${group.clients} — ${piece.title[lang]}`}
                    className="group relative block overflow-hidden rounded-2xl bg-white/5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  >
                    <img
                      src={imgUrl(`design/${piece.file}`)}
                      alt={`${group.clients} — ${piece.title[lang]}`}
                      width={piece.w}
                      height={piece.h}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-x-0 bottom-0 p-3 text-[11px] uppercase tracking-widest font-light text-white bg-gradient-to-t from-black/80 to-transparent md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-300">
                      {piece.title[lang]}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <AnimatePresence>
        {open && openGroup && (
          <Lightbox
            photos={openGroup.pieces.map((p) => ({
              src: imgUrl(`design/${p.file}`),
              alt: `${openGroup.clients} — ${p.title[lang]}`,
            }))}
            initialIndex={open.index}
            onClose={() => setOpen(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
