import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BankProvider } from './context/BankProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BankProvider />

  </StrictMode>,
)
