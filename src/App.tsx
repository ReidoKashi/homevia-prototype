import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Splash } from './components/Splash'
import { AdmissionPage } from './features/admission/AdmissionPage'
import { DashboardPage } from './features/patients/DashboardPage'
import { PatientPage } from './features/patients/PatientPage'
import { VisitPage } from './features/visits/VisitPage'
import { DischargePage } from './features/discharge/DischargePage'
import { PrintPage } from './features/printing/PrintPage'
import { GuidePage } from './features/demo/GuidePage'
import { PlaceholderPage } from './features/demo/PlaceholderPage'
import { SocialProfilePage } from './features/social/SocialProfilePage'

export default function App() {
  return (
    <>
      <Splash />
      <Routes>
        <Route path="/social" element={<SocialProfilePage />} />
        <Route element={<AppShell />}>
          <Route index element={<Navigate to="/patients" replace />} />
          <Route path="/patients" element={<DashboardPage />} />
          <Route path="/patients/:id" element={<PatientPage />} />
          <Route
            path="/patients/:id/admission/:step"
            element={<AdmissionPage />}
          />
          <Route path="/patients/:id/visits/:visitId" element={<VisitPage />} />
          <Route
            path="/patients/:id/discharge/:phase"
            element={<DischargePage />}
          />
          <Route path="/print/:id/:packet" element={<PrintPage />} />
          <Route path="/guide" element={<GuidePage />} />
          <Route path="/today" element={<PlaceholderPage title="Today" />} />
          <Route
            path="/documents"
            element={<PlaceholderPage title="Documents" />}
          />
          <Route
            path="*"
            element={<PlaceholderPage title="Page not found" />}
          />
        </Route>
      </Routes>
    </>
  )
}
