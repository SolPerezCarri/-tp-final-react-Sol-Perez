import React from 'react'
import ReactDom from "react-dom/client"
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import "@fortawesome/fontawesome-free/css/all.min.css"
import "animate.css"
import "bootstrap/dist/js/bootstrap.bundle.js"
import "./index.css"
import { BrowserRouter } from 'react-router-dom'

ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
        <App />
    </BrowserRouter>
  </React.StrictMode>,
)
