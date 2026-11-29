import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { brands, type Brand, type BrandSlice } from '../data/branding'
import { Lightbox } from '../components/Lightbox'
import { SectionHeader } from '../components/SectionHeader'
import { useLanguage } from '../i18n/LanguageContext'
import { imgUrl } from '../utils/imgUrl'

/** true cuando el viewport es >= md (768px) */
function useIsMd() {
  const [isMd, setIsMd] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const on = () => setIsMd(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return isMd
}

/** Reparte las secciones en N columnas conservando el orden de lectura
 *  (cada sección va a la columna más corta). */
function balance(slices: BrandSlice[], cols: number) {
  const out: { slice: BrandSlice; index: number }[][] = Array.from({ length: cols }, () => [])
  const heights = Array(cols).fill(0)
  slices.forEach((slice, index) => {
    const c = heights.indexOf(Math.min(...heights))
    out[c].push({ slice, index })
    heights[c] += slice.h / slice.w
  })
  return out
}

export function BrandingSection() {
  const { t, lang } = useLanguage()
  const isMd = useIsMd()
  const [activeId, setActiveId] = useState(brands[0].id)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const brand = brands.find((b) => b.id === activeId) as Brand

  const photos = useMemo(
    () =>
      brand.slices.map((s) => ({
        src: imgUrl(`${brand.dir}/${s.file}`),
        alt: `${brand.name} — ${s.label[lang]}`,
      })),
    [brand, lang],
  )

  const columns = useMemo(
    () => balance(brand.slices, isMd ? 2 : 1),
    [brand, isMd],
  )

  return (
    <section
      id="branding"
      className="relative px-4 sm:px-8 md:px-12 lg:px-20 py-12 md:py-32 overflow-hidden"
      style={{ background: '#0A0918' }}
    >
      {/* Glow que toma el color de la marca activa */}
      <div
        className="absolute pointer-events-none transition-all duration-700"
        style={{
          top: '8%',
          right: '-6%',
          width: '45%',
          height: '50%',
          background: `radial-gradient(ellipse, ${brand.accent}22 0%, transparent 68%)`,
          filter: 'blur(80px)',
        }}
      />

      <SectionHeader kicker={t.branding.kicker} heading={t.branding.heading} intro={t.branding.intro} />

      {/* Selector de marcas */}
      <div
        role="tablist"
        aria-label={t.branding.brandsLabel}
        className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-10 md:mb-14"
      >
        {brands.map((b) => {
          const active = b.id === activeId
          return (
            <button
              key={b.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveId(b.id)}
              className="group relative overflow-hidden rounded-2xl text-left aspect-[4/5] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition-all duration-300"
              style={{
                boxShadow: active ? `0 0 0 2px ${b.accent}` : '0 0 0 1px rgba(255,255,255,0.08)',
                opacity: active ? 1 : 0.62,
              }}
            >
              <img
                src={imgUrl(`${b.dir}/${b.slices[0].file}`)}
                alt=""
                loading="lazy"
                width={b.slices[0].w}
                height={b.slices[0].h}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 md:p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent">
                <p className="text-white font-bold uppercase tracking-tight leading-none text-lg md:text-xl">
                  {b.name}
                </p>
                <p className="text-white/65 text-[11px] uppercase tracking-widest font-light mt-1">
                  {b.tagline[lang]}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Caso de estudio */}
      <AnimatePresence mode="wait">
        <motion.div
          key={brand.id}
          role="tabpanel"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="relative z-10 grid gap-8 lg:gap-12 lg:grid-cols-[minmax(240px,320px)_1fr] items-start"
        >
          {/* Info */}
          <aside className="lg:sticky lg:top-28 flex flex-col gap-5">
            <div>
              <h3
                className="font-bold uppercase text-white leading-none tracking-tight"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
              >
                {brand.name}
              </h3>
              <p className="text-xs uppercase tracking-[0.25em] font-light mt-2" style={{ color: brand.accent }}>
                {brand.tagline[lang]}
              </p>
            </div>

            <p className="text-white/65 font-light leading-relaxed" style={{ fontSize: 'clamp(0.85rem, 1.3vw, 0.95rem)' }}>
              {brand.description[lang]}
            </p>

            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-white/45 font-light mb-2">
                {t.branding.palette}
              </p>
              <ul className="flex gap-2" aria-label={t.branding.palette}>
                {brand.colors.map((c) => (
                  <li
                    key={c}
                    title={c}
                    className="w-9 h-9 rounded-full border border-white/20"
                    style={{ background: c }}
                  />
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-white/45 font-light mb-2">
                {t.branding.scope}
              </p>
              <ul className="flex flex-wrap gap-2">
                {brand.disciplines.map((d) => (
                  <li
                    key={d.en}
                    className="text-xs uppercase tracking-widest font-light text-white/80 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.03]"
                  >
                    {d[lang]}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Secciones del book */}
          <div className={`grid gap-3 md:gap-4 ${isMd ? 'grid-cols-2' : 'grid-cols-1'} items-start`}>
            {columns.map((col, ci) => (
              <div key={ci} className="flex flex-col gap-3 md:gap-4">
                {col.map(({ slice, index }) => (
                  <motion.button
                    key={slice.file}
                    type="button"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '60px' }}
                    transition={{ duration: 0.5 }}
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`${t.branding.viewLarge}: ${brand.name} — ${slice.label[lang]}`}
                    className="group relative block overflow-hidden rounded-2xl bg-white/5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  >
                    <img
                      src={imgUrl(`${brand.dir}/${slice.file}`)}
                      alt={`${brand.name} — ${slice.label[lang]}`}
                      width={slice.w}
                      height={slice.h}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute left-3 bottom-3 text-[11px] uppercase tracking-widest font-light text-white bg-black/55 backdrop-blur-sm rounded-full px-3 py-1.5 opacity-90 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                      {slice.label[lang]}
                    </span>
                  </motion.button>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox photos={photos} initialIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
