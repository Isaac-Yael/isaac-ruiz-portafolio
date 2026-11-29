import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { designGroups } from '../data/design'
import { Lightbox } from '../components/Lightbox'
import { SectionHeader } from '../components/SectionHeader'
import { useLanguage } from '../i18n/LanguageContext'
import { imgUrl } from '../utils/imgUrl'

/** Reparte las piezas en N columnas, siempre a la columna más corta (conserva el orden). */
function balance<T extends { w: number; h: number }>(items: T[], cols: number) {
  const out: { item: T; index: number }[][] = Array.from({ length: cols }, () => [])
  const heights = Array(cols).fill(0)
  items.forEach((item, index) => {
    const c = heights.indexOf(Math.min(...heights))
    out[c].push({ item, index })
    heights[c] += item.h / item.w
  })
  return out
}

function useColumns() {
  const get = () =>
    typeof window === 'undefined'
      ? 2
      : window.matchMedia('(min-width: 1024px)').matches
        ? 4
        : window.matchMedia('(min-width: 768px)').matches
          ? 3
          : 2
  const [cols, setCols] = useState(get)
  useEffect(() => {
    const queries = [window.matchMedia('(min-width: 1024px)'), window.matchMedia('(min-width: 768px)')]
    const on = () => setCols(get())
    queries.forEach((q) => q.addEventListener('change', on))
    return () => queries.forEach((q) => q.removeEventListener('change', on))
  }, [])
  return cols
}

export function DesignSection() {
  const { t, lang } = useLanguage()
  const cols = useColumns()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  // Todas las piezas juntas, intercalando clientes para que se vea variado
  const pieces = useMemo(() => {
    const queues = designGroups.map((g) => g.pieces.map((p) => ({ ...p, client: g.clients })))
    const mixed: ((typeof queues)[number][number])[] = []
    while (queues.some((q) => q.length)) {
      for (const q of queues) {
        const next = q.shift()
        if (next) mixed.push(next)
      }
    }
    return mixed
  }, [])

  const columns = useMemo(() => balance(pieces, cols), [pieces, cols])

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

      <SectionHeader heading={t.design.heading} />

      <div className="relative z-10 grid gap-3 md:gap-4 items-start" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {columns.map((col, ci) => (
          <div key={ci} className="flex flex-col gap-3 md:gap-4">
            {col.map(({ item, index }) => (
              <motion.button
                key={item.file}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '60px' }}
                transition={{ duration: 0.5 }}
                onClick={() => setLightboxIndex(index)}
                aria-label={`${item.client} — ${item.title[lang]}`}
                className="group relative block overflow-hidden rounded-2xl bg-white/5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <img
                  src={imgUrl(`design/${item.file}`)}
                  alt={`${item.client} — ${item.title[lang]}`}
                  width={item.w}
                  height={item.h}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </motion.button>
            ))}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            photos={pieces.map((p) => ({
              src: imgUrl(`design/${p.file}`),
              alt: `${p.client} — ${p.title[lang]}`,
            }))}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
