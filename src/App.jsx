import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { TeamFlowProvider } from './context/TeamFlowContext'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import MyTasks from './pages/MyTasks'
import Team from './pages/Team'
import Settings from './pages/Settings'

export default function App() {
  return (
    <TeamFlowProvider>
      <BrowserRouter>
        <DashboardLayout>
          {({ searchQuery }) => (
            <Routes>
              <Route path="/" element={<Dashboard searchQuery={searchQuery} />} />
              <Route path="/projects" element={<Projects searchQuery={searchQuery} />} />
              <Route path="/tasks" element={<MyTasks searchQuery={searchQuery} />} />
              <Route path="/team" element={<Team searchQuery={searchQuery} />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          )}
        </DashboardLayout>
      </BrowserRouter>
    </TeamFlowProvider>
  )
}