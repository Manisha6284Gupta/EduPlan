import React from 'react'
import Navbar from '../components/common/Navbar'
import Hero from '../components/Landing/Hero'
import Features from '../components/Landing/Features'
import HowItWorks from '../components/Landing/HowItWorks'
import Footer from '../components/common/Footer'
import CTA from '../components/Landing/CTA'



function LandingPage() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Features/>
      <HowItWorks/>
      <CTA/>
      <Footer/>

    </div>
  )
}

export default LandingPage
