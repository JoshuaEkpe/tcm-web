import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/tokens.css'
import './styles/global.css'
import App from './App.jsx'
import { AuthProvider } from './auth/AuthContext.jsx'
import { StaffProvider } from './auth/StaffContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <StaffProvider>
          <App />
        </StaffProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
