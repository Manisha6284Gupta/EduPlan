import React from 'react'
import "./Features.css"
import Navbar from '../components/common/Navbar'

function Features() {
  return (
    <div>
      <Navbar/>
      <div 
        className='features-container'>
        <h1 className="features-title">Platform Features</h1>
        <p>
            A smart system to manage teacher planning and admin monitoring efficiently.
        </p>
      </div>
    </div>
  )
}

export default Features
