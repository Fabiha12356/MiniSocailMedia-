import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ProfileProvider } from './ProfileContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <ProfileProvider>
      <App />
    </ProfileProvider>
    </BrowserRouter>
  </StrictMode>,
)
