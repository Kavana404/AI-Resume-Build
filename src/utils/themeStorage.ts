export const THEME_COLORS = [
  { id: 'teal', label: 'Teal', value: 'hsl(168, 60%, 40%)' },
  { id: 'navy', label: 'Navy', value: 'hsl(220, 60%, 35%)' },
  { id: 'burgundy', label: 'Burgundy', value: 'hsl(345, 60%, 35%)' },
  { id: 'forest', label: 'Forest', value: 'hsl(150, 50%, 30%)' },
  { id: 'charcoal', label: 'Charcoal', value: 'hsl(0, 0%, 25%)' },
] as const

export type ThemeColorId = (typeof THEME_COLORS)[number]['id']

const STORAGE_KEY = 'resumeBuilderColor'
const DEFAULT: ThemeColorId = 'teal'

export function getStoredColor(): ThemeColorId {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === 'teal' || raw === 'navy' || raw === 'burgundy' || raw === 'forest' || raw === 'charcoal')
      return raw
    return DEFAULT
  } catch {
    return DEFAULT
  }
}

export function setStoredColor(id: ThemeColorId): void {
  try {
    localStorage.setItem(STORAGE_KEY, id)
  } catch {
    // ignore
  }
}

export function getThemeHsl(id: ThemeColorId): string {
  const found = THEME_COLORS.find((c) => c.id === id)
  return found ? found.value : THEME_COLORS[0].value
}
