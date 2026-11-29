// ============================================================
// CÓMO AGREGAR UN VIDEO O REEL (formato vertical 9:16):
// 1. Coloca el archivo en public/videos/ (ej: reel-03.mp4, 720x1280 recomendado)
//    y una miniatura opcional (reel-03.jpg).
// 2. Agrega una entrada al array de abajo con platform: 'local'.
//    Para YouTube/Vimeo/TikTok usa platform + embedUrl en lugar de src.
// ============================================================

export type VideoPlatform = 'local' | 'youtube' | 'vimeo' | 'instagram' | 'tiktok'

export interface Video {
  id: string
  title: string
  description?: { en: string; es: string }
  src?: string               // Ruta local dentro de public/ (platform 'local')
  embedUrl?: string          // URL de embed (platform distinto de 'local')
  thumbnail?: string         // Ruta dentro de public/ a la miniatura
  platform: VideoPlatform
  roles: { en: string; es: string }[]   // Tu participación en la pieza
  originalUrl?: string       // Enlace a la publicación original
  year?: string
}

const SCRIPT_EDIT = [
  { en: 'Scriptwriting', es: 'Guion' },
  { en: 'Editing', es: 'Edición' },
]

export const videos: Video[] = [
  {
    id: 'reel-01',
    title: 'Tu clit esconde esto',
    description: {
      en: 'Educational sexual-health reel — script and edit.',
      es: 'Reel educativo de salud sexual — guion y edición.',
    },
    src: 'videos/reel-01.mp4',
    thumbnail: 'videos/reel-01.jpg',
    platform: 'local',
    roles: SCRIPT_EDIT,
    originalUrl: 'https://www.instagram.com/reels/DgD-R_jskCm/',
    year: '2026',
  },
  {
    id: 'reel-02',
    title: '¿Es bueno tragar semen?',
    description: {
      en: 'Educational sexual-health reel — script and edit.',
      es: 'Reel educativo de salud sexual — guion y edición.',
    },
    src: 'videos/reel-02.mp4',
    thumbnail: 'videos/reel-02.jpg',
    platform: 'local',
    roles: SCRIPT_EDIT,
    originalUrl: 'https://www.instagram.com/reels/DcrwIZ0MuL4/',
    year: '2026',
  },
  {
    id: 'reel-03',
    title: 'Buscando proveedor en CDMX',
    description: {
      en: 'Street-format reel for Straven — script and edit.',
      es: 'Reel en formato calle para Straven — guion y edición.',
    },
    src: 'videos/reel-03.mp4',
    thumbnail: 'videos/reel-03.jpg',
    platform: 'local',
    roles: SCRIPT_EDIT,
    originalUrl: 'https://www.tiktok.com/@straven.mx/video/7677415400065256720',
    year: '2026',
  },
  {
    id: 'reel-04',
    title: 'Straven — Recorrido por locales',
    description: {
      en: 'Street-format reel for Straven — script and edit.',
      es: 'Reel en formato calle para Straven — guion y edición.',
    },
    src: 'videos/reel-04.mp4',
    thumbnail: 'videos/reel-04.jpg',
    platform: 'local',
    roles: SCRIPT_EDIT,
    originalUrl: 'https://www.tiktok.com/@straven.mx/video/7628321211478592775',
    year: '2026',
  },
  {
    id: 'reel-05',
    title: 'VMTOP — Recorrido en CDMX',
    description: {
      en: 'Street-format reel for VMTOP — script and edit.',
      es: 'Reel en formato calle para VMTOP — guion y edición.',
    },
    src: 'videos/reel-05.mp4',
    thumbnail: 'videos/reel-05.jpg',
    platform: 'local',
    roles: SCRIPT_EDIT,
    originalUrl: 'https://vt.tiktok.com/ZSsP52eG2/',
    year: '2026',
  },
]
