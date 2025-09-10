import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Crud from './components/crud.jsx';

import SampleRoute from './components/SampleRoute.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Crud/> */}
    <SampleRoute/>
  </StrictMode>,
)
