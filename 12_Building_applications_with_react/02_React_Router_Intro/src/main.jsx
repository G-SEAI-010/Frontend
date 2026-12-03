import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import { DrinksProvider } from './context/DrinksProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <DrinksProvider>
        <App />
      </DrinksProvider>
    </BrowserRouter>
  </StrictMode>,
)
