import React from 'react'

function Hero() {
  return (
    <section className="bg-gray-50 px-10 flex flex-col md:flex-row items-center">
      {/* Left Content */}
      <div className='md:w-1/2'>
         <h1 className='text-4xl font-bold mb-4'>
          Teacher Weekly Work <br/> Planning & Monitoring System

         </h1>
         <p>
          Streamline weekly planning and monitoring of teacher' tasks.
         </p>
         <button className='bg-blue-600 text-white px-6 py-3 rounded'>
          Get Started
         </button>

      </div>

      {/* Right Image */}
      <div className="md:w-1/2 mt-10 md:mt-0">
         <img src="/hero.png" alt="Teacher Illustration" className="w-full" />

      </div>
      
    </section>
  )
}

export default Hero
