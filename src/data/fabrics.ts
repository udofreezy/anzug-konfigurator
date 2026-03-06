import { FabricId } from '../store/useConfigStore'

export interface FabricDef {
  id: FabricId
  name: string
  description: string
  roughness: number
  sheen: number
  normalStrength: number
}

export const fabrics: FabricDef[] = [
  {
    id: 'wolle',
    name: 'Wolle',
    description: 'Klassischer Schurwollstoff, ganzjährig tragbar',
    roughness: 0.8,
    sheen: 0.1,
    normalStrength: 0.3,
  },
  {
    id: 'kaschmir',
    name: 'Kaschmir',
    description: 'Weich und luxuriös, leichter Glanz',
    roughness: 0.7,
    sheen: 0.2,
    normalStrength: 0.2,
  },
  {
    id: 'seide',
    name: 'Seide',
    description: 'Eleganter Glanz, ideal für Abendanlässe',
    roughness: 0.3,
    sheen: 0.8,
    normalStrength: 0.1,
  },
  {
    id: 'leinen',
    name: 'Leinen',
    description: 'Natürliche Textur, perfekt für den Sommer',
    roughness: 0.9,
    sheen: 0.05,
    normalStrength: 0.5,
  },
  {
    id: 'tweed',
    name: 'Tweed',
    description: 'Robuster britischer Stoff mit Charakter',
    roughness: 0.95,
    sheen: 0.0,
    normalStrength: 0.7,
  },
  {
    id: 'baumwolle',
    name: 'Baumwolle',
    description: 'Lässig und pflegeleicht, vielseitig einsetzbar',
    roughness: 0.85,
    sheen: 0.05,
    normalStrength: 0.35,
  },
]

export const fabricMap = Object.fromEntries(fabrics.map((f) => [f.id, f])) as Record<FabricId, FabricDef>
