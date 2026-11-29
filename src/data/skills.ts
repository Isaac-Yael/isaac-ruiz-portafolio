// ============================================================
// HABILIDADES — herramientas con logo y medidor de dominio.
// level: 0–100 (se muestra como barra y porcentaje).
// Los logos están en public/logos/ (puedes reemplazarlos por
// los oficiales usando el mismo nombre de archivo).
// ============================================================
import type { L10n } from './branding'

export interface Tool {
  name: string
  logo: string   // ruta dentro de public/
  level: number  // 0–100
  color: string  // color del medidor
}

export interface SkillCategory {
  id: string
  name: L10n
  tools: Tool[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai',
    name: { en: 'Generative AI', es: 'IA generativa' },
    tools: [
      { name: 'Higgsfield', logo: 'logos/higgsfield.svg', level: 95, color: '#C4B5FD' },
      { name: 'Claude', logo: 'logos/claude.svg', level: 95, color: '#D97757' },
      { name: 'ChatGPT', logo: 'logos/chatgpt.svg', level: 80, color: '#10A37F' },
    ],
  },
  {
    id: 'social',
    name: { en: 'Social media & automation', es: 'Redes y automatización' },
    tools: [
      { name: 'Metricool', logo: 'logos/metricool.png', level: 92, color: '#A3E635' },
      { name: 'Claude MCP', logo: 'logos/claude-mcp.svg', level: 90, color: '#D97757' },
    ],
  },
  {
    id: 'video',
    name: { en: 'Video & motion', es: 'Video y motion' },
    tools: [
      { name: 'CapCut Pro', logo: 'logos/capcut.svg', level: 95, color: '#22D3EE' },
      { name: 'After Effects', logo: 'logos/aftereffects.svg', level: 75, color: '#9999FF' },
      { name: 'Media Encoder', logo: 'logos/mediaencoder.svg', level: 80, color: '#00C8FF' },
    ],
  },
  {
    id: 'design',
    name: { en: 'Photo & design', es: 'Foto y diseño' },
    tools: [
      { name: 'Photoshop', logo: 'logos/photoshop.svg', level: 90, color: '#31A8FF' },
      { name: 'Illustrator', logo: 'logos/illustrator.svg', level: 90, color: '#FF9A00' },
      { name: 'Lightroom', logo: 'logos/lightroom.svg', level: 85, color: '#5CC8FF' },
    ],
  },
]
