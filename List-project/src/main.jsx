import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

let root = document.getElementById("root")

let ui = createRoot(root)

ui.render(
  <App/>
)