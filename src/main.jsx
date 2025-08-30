import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './components/header'
import Footer from './components/footer'
import Sidebar from './components/sidebar'
import Navbar from './components/navbar'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header/>
    <Header/>
    <Header/>
    <Header/>
    <Footer/>

  </StrictMode>,
)
