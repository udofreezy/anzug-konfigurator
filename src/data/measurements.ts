import { MeasurementKey } from '../store/useConfigStore'

export interface MeasurementDef {
  key: MeasurementKey
  name: string
  unit: string
  min: number
  max: number
  step: number
  defaultValue: number
}

export const measurements: MeasurementDef[] = [
  { key: 'chest', name: 'Brustumfang', unit: 'cm', min: 88, max: 130, step: 1, defaultValue: 100 },
  { key: 'waist', name: 'Taillenumfang', unit: 'cm', min: 72, max: 120, step: 1, defaultValue: 84 },
  { key: 'hip', name: 'Hüftumfang', unit: 'cm', min: 88, max: 130, step: 1, defaultValue: 98 },
  { key: 'shoulders', name: 'Schulterbreite', unit: 'cm', min: 40, max: 56, step: 0.5, defaultValue: 46 },
  { key: 'sleeveLength', name: 'Ärmellänge', unit: 'cm', min: 58, max: 72, step: 0.5, defaultValue: 64 },
  { key: 'backLength', name: 'Rückenlänge', unit: 'cm', min: 68, max: 82, step: 0.5, defaultValue: 74 },
  { key: 'trouserLength', name: 'Hosenlänge', unit: 'cm', min: 95, max: 115, step: 0.5, defaultValue: 105 },
  { key: 'inseam', name: 'Schrittlänge', unit: 'cm', min: 72, max: 90, step: 0.5, defaultValue: 81 },
]
