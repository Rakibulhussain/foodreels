import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import axios from 'axios'

import App from './App.jsx'
import { API_BASE } from './config/api'

// set global axios base and credentials
axios.defaults.baseURL = API_BASE
axios.defaults.withCredentials = true

createRoot(document.getElementById('root')).render(

    <App />
  
)
