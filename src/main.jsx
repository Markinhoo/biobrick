import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/base.css'
import './styles/header.css'
import './styles/hero.css'
import './styles/sections.css'
import './styles/footer.css'
import './styles/responsive.css'
import './styles/interactions.css'
import './styles/refinements.css'
import './styles/carousel.css'
import './styles/floating-refinements.css'
import './styles/mobile-nav.css'
import './styles/typography.css'
import './styles/services-carousel.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
