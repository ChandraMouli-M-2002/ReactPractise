import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import SideBarTest from './Components/SideBarTest.tsx'
import PieChart  from './Components/PieChart.tsx'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <SideBarTest /> */}
    <App/>
  </StrictMode>,
)
