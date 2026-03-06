import { PatternId } from '../store/useConfigStore'

export interface PatternDef {
  id: PatternId
  name: string
  description: string
  shaderIndex: number
  defaultScale: number
}

export const patterns: PatternDef[] = [
  { id: 'uni', name: 'Uni', description: 'Einfarbig, klassisch elegant', shaderIndex: 0, defaultScale: 1.0 },
  { id: 'nadelstreifen', name: 'Nadelstreifen', description: 'Feine vertikale Streifen', shaderIndex: 1, defaultScale: 30.0 },
  { id: 'kreidestreifen', name: 'Kreidestreifen', description: 'Breitere, weiche Streifen', shaderIndex: 2, defaultScale: 20.0 },
  { id: 'fischgrat', name: 'Fischgrät', description: 'V-förmiges Zick-Zack-Muster', shaderIndex: 3, defaultScale: 40.0 },
  { id: 'hahnentritt', name: 'Hahnentritt', description: 'Klassisches Schachbrettmuster', shaderIndex: 4, defaultScale: 25.0 },
  { id: 'glencheck', name: 'Glen Check', description: 'Elegantes Karo-Muster', shaderIndex: 5, defaultScale: 15.0 },
  { id: 'fensterkaros', name: 'Fensterkaros', description: 'Breites Gittermuster', shaderIndex: 6, defaultScale: 10.0 },
  { id: 'birdseye', name: "Bird's Eye", description: 'Feines Punktmuster', shaderIndex: 7, defaultScale: 35.0 },
]

export const patternMap = Object.fromEntries(patterns.map((p) => [p.id, p])) as Record<PatternId, PatternDef>
