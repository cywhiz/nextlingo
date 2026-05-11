import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Silent One-Time Session Refresh
// This ensures that speech synthesis and browser environments are fully synchronized.
// It only reloads once per browser session.
if (!sessionStorage.getItem('nextlingo_init_sync')) {
  sessionStorage.setItem('nextlingo_init_sync', 'true');
  window.location.reload();
} else {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
