import { createBrowserRouter } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { HomePage } from './pages/HomePage'
import { AnalyzerPage } from './pages/AnalyzerPage'
import { RoleLibraryPage } from './pages/RoleLibraryPage'
import { LearningPathPage } from './pages/LearningPathPage'
import { NotFoundPage } from './pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'analyzer', element: <AnalyzerPage /> },
      { path: 'library', element: <RoleLibraryPage /> },
      { path: 'learning-path', element: <LearningPathPage /> },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
