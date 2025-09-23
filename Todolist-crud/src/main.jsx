import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Crud from './components/crud.jsx';

import SampleRoute from './components/SampleRoute.jsx';

import OptimizeCrud from './optimizecrud/parentItem.jsx';

import Sample from './practise.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Crud/> */}
    {/* <SampleRoute/> */}
    {/* <OptimizeCrud/> */}
    <Sample/>
  </StrictMode>,
)
