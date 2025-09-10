import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Classcom from './classcomponent.jsx'
import Asyncs from './aync.jsx'
import Bubbling from './bubbling.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Classcom/> */}
    <Asyncs/>
    {/* <Bubbling/> */}
  </StrictMode>,
)
