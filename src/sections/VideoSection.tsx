import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, X } from 'lucide-react'
import { videos, type Video } from '../data/videos'
import { GradientLine } from '../components/GradientLine'
import { useLanguage } from '../i18n/LanguageContext'
import { imgUrl } from '../utils/imgUrl'

export function VideoSection() {
  const { t, lang } = useLanguage()
  const [active, setActive] = useState<Video | null>(null)

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <section
      id="video"
      className="relative px-4 sm:px-8 md:px-12 lg:px-20 py-12 md:py-32 overflow-hidden"
      
    >
      {/* Glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '5%',
          left: '-5%',
          width: '40%',
          height: '50%',
          background: 'radial-gradient(ellipse, rgba(30, 50, 200, 0.07) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      {/* Header */}
      <div className="relative z-10 mb-10 md:mb-14">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.3em] text-white/55 font-light mb-3"
        >
          {t.video.kicker}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="font-bold uppercase text-white leading-none tracking-tight"
          style={{ fontSize: 'clamp(2rem, 5vw, 5rem)' }}
        >
          {t.video.heading}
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
      </div>

      {/* Grid or empty state */}
      <div className="relative z-10">
        {videos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {videos.map((video, i) => (
              <motion.button
                type="button"
                key={video.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-2xl bg-white/5 aspect-[9/16] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                onClick={() => setActive(video)}
                aria-label={video.title}
              >
                {video.thumbnail ? (
                  <img
                    src={imgUrl(video.thumbnail)}
                    alt={video.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="w-full h-full bg-white/5" />
                )}
                <div className="absolute inset-0 bg-black/15 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full border-2 border-white/80 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 backdrop-blur-sm">
                    <Play size={20} className="text-white fill-white translate-x-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                  <p className="text-white font-medium text-sm leading-snug">{video.title}</p>
                  <p className="text-white/65 text-[11px] uppercase tracking-widest font-light mt-1">
                    {video.roles.map((r) => r[lang]).join(' · ')}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="border border-white/8 rounded-3xl p-16 md:p-24 text-center"
          >
            <div className="w-16 h-16 rounded-full border border-white/15 flex items-center justify-center mx-auto mb-6">
              <Play size={22} className="text-white/40 translate-x-0.5" />
            </div>
            <p className="text-white/45 text-sm uppercase tracking-widest font-light mb-2">
              {t.video.empty}
            </p>
            <p className="text-white/25 text-xs font-light max-w-xs mx-auto">
              {t.video.emptyHint}{' '}
              <code className="text-white/35">src/data/videos.ts</code>
            </p>
          </motion.div>
        )}
      </div>

      {/* Video modal — vertical player */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-4 md:p-8 gap-4"
            style={{ background: 'rgba(0,0,0,0.95)' }}
            onClick={() => setActive(null)}
          >
            <button
              className="absolute top-5 right-5 text-white/60 hover:text-white transition-colors p-2"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-black"
              style={{ height: 'min(82vh, 820px)', maxWidth: '92vw' }}
              onClick={(e) => e.stopPropagation()}
            >
              {active.platform === 'local' && active.src ? (
                <video
                  src={imgUrl(active.src)}
                  poster={active.thumbnail ? imgUrl(active.thumbnail) : undefined}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                />
              ) : (
                <iframe
                  src={active.embedUrl}
                  title={active.title}
                  className="w-full h-full"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              )}
            </motion.div>
            <div className="text-center" onClick={(e) => e.stopPropagation()}>
              <p className="text-white text-sm font-medium">{active.title}</p>
              <p className="text-white/55 text-xs uppercase tracking-widest font-light mt-1">
                {active.roles.map((r) => r[lang]).join(' · ')}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
