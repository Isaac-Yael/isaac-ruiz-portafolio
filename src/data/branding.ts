// ============================================================
// BRANDING CORPORATIVO — Book dividido por marca.
// Cada marca tiene su página del book cortada en secciones
// (portada, concepto, color, tipografía, aplicaciones…).
// Archivos en: public/branding/[id]/NN-nombre.webp
// Para agregar una marca: copia un bloque y sube sus secciones.
// ============================================================

export interface L10n {
  en: string
  es: string
}

export interface BrandSlice {
  file: string
  label: L10n
  w: number
  h: number
}

export interface Brand {
  id: string
  name: string
  tagline: L10n
  description: L10n
  disciplines: L10n[]
  colors: string[]
  accent: string
  dir: string
  slices: BrandSlice[]
}

export const brands: Brand[] = [
  {
    id: 'oshito',
    name: 'Oshito',
    tagline: { en: 'Novelties & Gifts', es: 'Novedades y Regalos' },
    description: {
      en: 'Corporate identity for a novelty and gift store: a friendly bear mascot, a fresh teal and coral palette, and a full set of packaging, stationery and apparel.',
      es: 'Identidad corporativa para una tienda de novedades y regalos: mascota de osito, paleta fresca en turquesa y coral, y un sistema completo de empaque, papelería y playeras.',
    },
    disciplines: [
      { en: 'Logo & mascot', es: 'Logo y mascota' },
      { en: 'Packaging', es: 'Empaque' },
      { en: 'Stationery', es: 'Papelería' },
      { en: 'Apparel', es: 'Textil' },
    ],
    colors: ['#70BFBC', '#E87556'],
    accent: '#E87556',
    dir: 'branding/oshito',
    slices: [
      { file: '01-cover.webp', label: { en: 'Cover', es: 'Portada' }, w: 1400, h: 2188 },
      { file: '02-color-type.webp', label: { en: 'Color & typography', es: 'Color y tipografía' }, w: 1400, h: 2179 },
      { file: '03-applications.webp', label: { en: 'Packaging & flyer', es: 'Empaque y flyer' }, w: 1400, h: 2044 },
      { file: '04-stationery.webp', label: { en: 'Stationery & cards', es: 'Papelería y tarjetas' }, w: 1400, h: 2154 },
      { file: '05-apparel.webp', label: { en: 'Apparel', es: 'Playeras' }, w: 1400, h: 1060 },
    ],
  },
  {
    id: 'family-burgers',
    name: 'Family Burgers',
    tagline: { en: 'Street-corner burgers', es: 'Hamburguesas de esquina' },
    description: {
      en: 'Brand identity for a street-side burger spot that delivers big-chain quality, service and flavor: logo construction, warm palette, Fira Sans typography and delivery-ready collateral.',
      es: 'Identidad para un punto de venta callejero que ofrece la calidad, el servicio y el sabor de las grandes marcas: construcción del logo, paleta cálida, tipografía Fira Sans y piezas para servicio a domicilio.',
    },
    disciplines: [
      { en: 'Logo system', es: 'Sistema de logo' },
      { en: 'Print collateral', es: 'Material impreso' },
      { en: 'Merchandising', es: 'Merchandising' },
    ],
    colors: ['#7F1B0C', '#E34B26', '#DB9300', '#F7B583'],
    accent: '#DB9300',
    dir: 'branding/family-burgers',
    slices: [
      { file: '01-cover-concept.webp', label: { en: 'Cover & concept', es: 'Portada y concepto' }, w: 1400, h: 2171 },
      { file: '02-structure-color.webp', label: { en: 'Structure & color', es: 'Estructura y color' }, w: 1400, h: 2069 },
      { file: '03-typography.webp', label: { en: 'Typography', es: 'Tipografía' }, w: 1400, h: 1102 },
      { file: '04-cards.webp', label: { en: 'Business cards', es: 'Tarjetas de presentación' }, w: 1400, h: 1136 },
      { file: '05-flyers.webp', label: { en: 'Flyers', es: 'Volantes' }, w: 1400, h: 1094 },
      { file: '06-cap-logo.webp', label: { en: 'Cap & one-color logo', es: 'Gorra y logo a una tinta' }, w: 1400, h: 1589 },
    ],
  },
  {
    id: 'dmp',
    name: 'dmp',
    tagline: { en: 'UX/UI design app', es: 'App de diseño UX/UI' },
    description: {
      en: 'Logo, visual language and interface design for a mobile app: grid anatomy, color palette, ASAP typography, custom iconography and Play Store presentation.',
      es: 'Logo, lenguaje visual e interfaz para una app móvil: anatomía en retícula, paleta de color, tipografía ASAP, iconografía propia y presentación en Play Store.',
    },
    disciplines: [
      { en: 'UX/UI', es: 'UX/UI' },
      { en: 'Iconography', es: 'Iconografía' },
      { en: 'App identity', es: 'Identidad de app' },
    ],
    colors: ['#93667D', '#FFC7C8', '#FEEBE9'],
    accent: '#FFC7C8',
    dir: 'branding/dmp',
    slices: [
      { file: '01-cover.webp', label: { en: 'Cover', es: 'Portada' }, w: 1400, h: 1085 },
      { file: '02-anatomy.webp', label: { en: 'Logo anatomy', es: 'Anatomía del logo' }, w: 1400, h: 1068 },
      { file: '03-color.webp', label: { en: 'Brand colors', es: 'Color corporativo' }, w: 1400, h: 1153 },
      { file: '04-typography.webp', label: { en: 'Typography', es: 'Tipografía' }, w: 1400, h: 1018 },
      { file: '05-iconography.webp', label: { en: 'Iconography', es: 'Iconografía' }, w: 1400, h: 1018 },
      { file: '06-playstore.webp', label: { en: 'Play Store icon & screen', es: 'Icono y pantalla Play Store' }, w: 1400, h: 1187 },
      { file: '07-mockup.webp', label: { en: 'Interface mockup', es: 'Mockup de interfaz' }, w: 1400, h: 950 },
      { file: '08-screen.webp', label: { en: 'App screen', es: 'Pantalla de la app' }, w: 1400, h: 1171 },
    ],
  },
  {
    id: 'vazper',
    name: 'Vazper',
    tagline: { en: 'Since 1978', es: 'Desde 1978' },
    description: {
      en: 'Commemorative rebrand for a dairy and grocery store in Mexico City with over 50 years of history: a logo built from its products, warm earthy colors and a corporate uniform.',
      es: 'Rebranding conmemorativo para una cremería y abarrotes de la CDMX con más de 50 años de historia: un logo construido con sus productos, colores cálidos y amaderados, y uniforme corporativo.',
    },
    disciplines: [
      { en: 'Rebranding', es: 'Rebranding' },
      { en: 'Logo concept', es: 'Concepto de logo' },
      { en: 'Uniform', es: 'Uniforme' },
    ],
    colors: ['#230C06', '#DD7A02', '#E7D09C'],
    accent: '#DD7A02',
    dir: 'branding/vazper',
    slices: [
      { file: '01-cover.webp', label: { en: 'Cover', es: 'Portada' }, w: 1400, h: 1128 },
      { file: '02-concept.webp', label: { en: 'Concept & anatomy', es: 'Concepto y anatomía' }, w: 1400, h: 2010 },
      { file: '03-color-type.webp', label: { en: 'Color & typography', es: 'Color y tipografía' }, w: 1400, h: 2078 },
      { file: '04-apparel.webp', label: { en: 'Corporate polo', es: 'Playera corporativa' }, w: 1400, h: 1962 },
    ],
  },
]
