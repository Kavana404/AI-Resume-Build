import { Routes, Route, Navigate } from 'react-router-dom'
import { ResumeProvider } from './context/ResumeContext'
import { TemplateProvider } from './context/TemplateContext'
import { ResumeLayout } from './layouts/ResumeLayout'
import { HomePage } from './pages/resume/HomePage'
import { BuilderPage } from './pages/resume/BuilderPage'
import { PreviewPage } from './pages/resume/PreviewPage'
import { ProofPlaceholderPage } from './pages/resume/ProofPlaceholderPage'
import { RBStepPage } from './pages/rb/RBStepPage'
import { ProofPage } from './pages/rb/ProofPage'

const RB_STEP_PATHS = [
  '01-problem',
  '02-market',
  '03-architecture',
  '04-hld',
  '05-lld',
  '06-build',
  '07-test',
  '08-ship',
] as const

function App() {
  return (
    <ResumeProvider>
      <TemplateProvider>
        <Routes>
        <Route path="/" element={<ResumeLayout />}>
          <Route index element={<HomePage />} />
          <Route path="builder" element={<BuilderPage />} />
          <Route path="preview" element={<PreviewPage />} />
          <Route path="proof" element={<ProofPlaceholderPage />} />
        </Route>
        {RB_STEP_PATHS.map((path, index) => (
          <Route
            key={path}
            path={`/rb/${path}`}
            element={<RBStepPage stepPath={path} stepNumber={index + 1} />}
          />
        ))}
        <Route path="/rb/proof" element={<ProofPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </TemplateProvider>
    </ResumeProvider>
  )
}

export default App
