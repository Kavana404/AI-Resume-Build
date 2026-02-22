import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import type { ResumeTemplate } from '../utils/templateStorage'
import { getStoredTemplate, setStoredTemplate } from '../utils/templateStorage'
import type { ThemeColorId } from '../utils/themeStorage'
import { getStoredColor, setStoredColor, getThemeHsl } from '../utils/themeStorage'

interface TemplateContextValue {
  template: ResumeTemplate
  setTemplate: (t: ResumeTemplate) => void
  colorId: ThemeColorId
  setColorId: (id: ThemeColorId) => void
  accentHsl: string
}

const TemplateContext = createContext<TemplateContextValue | null>(null)

export function TemplateProvider({ children }: { children: ReactNode }) {
  const [template, setTemplateState] = useState<ResumeTemplate>(getStoredTemplate)
  const [colorId, setColorIdState] = useState<ThemeColorId>(getStoredColor)

  useEffect(() => {
    setStoredTemplate(template)
  }, [template])

  useEffect(() => {
    setStoredColor(colorId)
  }, [colorId])

  const setTemplate = useCallback((t: ResumeTemplate) => {
    setTemplateState(t)
  }, [])

  const setColorId = useCallback((id: ThemeColorId) => {
    setColorIdState(id)
  }, [])

  const accentHsl = getThemeHsl(colorId)

  return (
    <TemplateContext.Provider value={{ template, setTemplate, colorId, setColorId, accentHsl }}>
      {children}
    </TemplateContext.Provider>
  )
}

export function useTemplate() {
  const ctx = useContext(TemplateContext)
  if (!ctx) throw new Error('useTemplate must be used within TemplateProvider')
  return ctx
}
