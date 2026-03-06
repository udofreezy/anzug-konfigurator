import { LapelType, BreastedType, PocketType, VentType, TrouserFit } from '../store/useConfigStore'

export interface StyleOption<T extends string> {
  id: T
  name: string
  description: string
}

export const lapelOptions: StyleOption<LapelType>[] = [
  { id: 'notch', name: 'Steigendes Revers', description: 'Klassisch und vielseitig' },
  { id: 'peak', name: 'Spitzes Revers', description: 'Formell und markant' },
  { id: 'shawl', name: 'Schalkragen', description: 'Elegant für Abendanlässe' },
]

export const breastedOptions: StyleOption<BreastedType>[] = [
  { id: 'single', name: 'Einreiher', description: 'Modern und schlank' },
  { id: 'double', name: 'Zweireiher', description: 'Traditionell und kraftvoll' },
]

export const pocketOptions: StyleOption<PocketType>[] = [
  { id: 'flap', name: 'Klappentasche', description: 'Klassische Pattentasche' },
  { id: 'jetted', name: 'Paspeltasche', description: 'Schlicht und formell' },
  { id: 'patch', name: 'Aufgesetzte Tasche', description: 'Lässig und sportlich' },
]

export const ventOptions: StyleOption<VentType>[] = [
  { id: 'center', name: 'Mittlerer Schlitz', description: 'Amerikanischer Stil' },
  { id: 'side', name: 'Seitenschlitze', description: 'Britischer Stil' },
  { id: 'none', name: 'Ohne Schlitz', description: 'Italienischer Stil' },
]

export const trouserFitOptions: StyleOption<TrouserFit>[] = [
  { id: 'slim', name: 'Slim Fit', description: 'Schmal geschnitten' },
  { id: 'regular', name: 'Regular Fit', description: 'Klassische Passform' },
  { id: 'wide', name: 'Wide Fit', description: 'Weiter Schnitt' },
]
