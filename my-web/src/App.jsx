import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import space from './assets/space.png'
import s23NoBg from './assets/s23_no_bg.png'
import './App.css'
import Boton from './buttons'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <section className='main'>
      <div className="header-container">
        <div className="banner">
          <img src={""} alt="Hero" className="banner-bg" />
          <img src={""} alt="S23" className="s23-img" />
          <nav className="banner-nav">
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </div>
      <div className="main-container">
        <div className="banner-section">
          <div className="content-card"></div>
        </div>
        <Boton texto="Play"/>

      </div>
      <div className="footer-container">
        <p>Copyright © 2023 My Website. All rights reserved.</p>
      </div>
    </section>
     
    </>
  )
}

export default App
