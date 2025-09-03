import React from 'react'
import Navbar from '../Navbar/Navbar'
import About from '../About/About'
import Experience from '../Experience/Experience'
import Skills from '../Skills/Skills'
import Project from '../Projects/Project'
import Contact from '../Contact/Contact'
import Footer from '../Footer/Footer'
import './Home.css'

function Home() {
  return (
    <div className='HomeItems'>
        <Navbar/>
        <div>
       <section id="about"><About/></section>
       </div>
       <div>
       <section id = "experience"><Experience/></section>
       </div>
       <div>
       <section id="skills"><Skills/></section>
       </div>
       <div>
       <section id="projects"><Project/></section>
       </div>
       <div>
       <section id="contact"><Contact/></section>
       </div>
       <div>
       <section id="footer"><Footer/></section>
       </div>

    </div>
  )
}

export default Home