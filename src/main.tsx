import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.tsx'
import { Dashboard } from './components/Dashboard.tsx'
import { DashboardItem } from './components/DashboardItem.tsx'
import { NotFoundPage } from './components/NotFoundPage.tsx'
import './index.css'


const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/dashboard', element: <Dashboard /> },
  { path: '/dashboard/:id', element: <DashboardItem /> },
  { path: '*', element: <NotFoundPage /> },
])


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
