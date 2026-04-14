import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PokemonProvider } from './context/Context.jsx';
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PokemonProvider>
      {/* Quitamos el BrowserRouter de aquí */}
      <App />
    </PokemonProvider>
  </StrictMode>,
)