// ============================================================
// DISEÑO PARA REDES SOCIALES — agrupado por cliente / industria.
// Archivos en: public/design/[nombre].webp
// ============================================================
import type { L10n } from './branding'

export interface DesignPiece {
  file: string
  title: L10n
  w: number
  h: number
}

export interface DesignGroup {
  id: string
  industry: L10n
  clients: string
  description: L10n
  pieces: DesignPiece[]
}

export const designGroups: DesignGroup[] = [
  {
    id: 'procali',
    industry: { en: 'Food & baking', es: 'Alimentos y repostería' },
    clients: 'Procali · Avíos del Bajío',
    description: {
      en: 'Social content for chocolate coatings: product hero posts, recipes and engagement formats.',
      es: 'Contenido social para coberturas de chocolate: posts de producto, recetas y formatos de interacción.',
    },
    pieces: [
      { file: 'procali-team-fresa-chocolate.webp', title: { en: 'Team Strawberry vs Team Chocolate', es: 'Team Fresa vs Team Chocolate' }, w: 1200, h: 1201 },
      { file: 'procali-sabor-inigualable.webp', title: { en: 'Unmatched flavor', es: 'Sabor inigualable' }, w: 1200, h: 1201 },
      { file: 'procali-creaciones.webp', title: { en: 'The perfect complement', es: 'El complemento perfecto' }, w: 1200, h: 1201 },
      { file: 'procali-muffins-receta.webp', title: { en: 'Chocolate muffins recipe', es: 'Receta de muffins de chocolate' }, w: 1200, h: 1200 },
    ],
  },
  {
    id: 'real-estate',
    industry: { en: 'Real estate', es: 'Inmobiliario' },
    clients: 'Aurora Residencial · MIO',
    description: {
      en: 'Launch and sales posts for residential developments.',
      es: 'Posts de lanzamiento y venta para desarrollos residenciales.',
    },
    pieces: [
      { file: 'aurora-residencial.webp', title: { en: 'Aurora — unmatched lifestyle', es: 'Aurora — estilo de vida sin igual' }, w: 1200, h: 1200 },
      { file: 'mio-departamentos.webp', title: { en: 'MIO — an exclusive lifestyle', es: 'MIO — un estilo de vida exclusivo' }, w: 1200, h: 1200 },
    ],
  },
  {
    id: 'straven',
    industry: { en: 'Wholesale retail', es: 'Comercio mayorista' },
    clients: 'Straven',
    description: {
      en: 'Vertical 4:5 designs for a wholesale clothing and footwear brand: pricing packs and live-stream covers.',
      es: 'Diseños verticales 4:5 para una marca mayorista de ropa y calzado: paquetes con precios y portadas de lives.',
    },
    pieces: [
      { file: 'straven-vans-paquete.webp', title: { en: 'Vans bundle', es: 'Paquete Vans' }, w: 1200, h: 1500 },
      { file: 'straven-mayoreo-productos.webp', title: { en: '5 products to sell wholesale', es: '5 productos para vender al mayoreo' }, w: 1200, h: 1500 },
      { file: 'straven-ideas-mayoristas.webp', title: { en: '5 business ideas for wholesalers', es: '5 ideas de negocio para mayoristas' }, w: 1200, h: 1500 },
    ],
  },
]
