import React from 'react'
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

function About() {
  return (
    <>
      <Navbar/>
      {/* HERO SECTION */}
      <section className="bg-blue-50 px-10 py-16 text-center">
        <h1>
            About EduPlan
        </h1>
        <p>
            EduPlan is a Teacher Weekly Work Planning & Monitoring System designed to simplify academic planning and improve transparency between teachers and administrators.
        </p>

      </section>

      {/* ABOUT CONTENT */}
      <section className='px-10 py-16 max-w-6xl mx-auto'>
        <div className='grid md:grid-cols-2 gap-10'>
            {/* LEFT */}
            <div>
                <h2 className="text-2xl font-bold mb-4">
                    Why EduPlan
                </h2>
                <p>
                    Managing weekly teaching plans manually is time-comsuming and inefficient. EduPlan solves this by providing a centralized digital platform where teachers can upload weekly plans and administrators can monitor progress easily.
                </p>
                <p>
                    The system ensures timely submissions, accountability, and better academic planning across schools and institutions.
                </p>

            </div>
            {/* RIGHT */}

            <div className="bg-white p-6 rounded shadow">
                <h3 className='text-xl font-semibold mb-4'>
                    Built for Educators
                </h3>
                <ul>
                    <li>Teacher can upload weekly plans </li>
                    <li>Admin can track submissions</li>
                    <li>Automated reminders</li>
                    <li>Reports & communications</li>
                </ul>
            </div>

        </div>

      </section>

      {/* TECH STACK */}
      <section className='px-10 py-16 text-center'>
        <h2 className= "text-2xl font-bold mb-6">
            Technology Used
        </h2>

        <div className='flex justify-center gap-6 flex-wrap'>
            <span className="px-4 py-2 bg-gray-100 rounded">MongoDB</span>
            <span className="px-4 py-2 bg-gray-100 rounded">Expres.js</span>
            <span className="px-4 py-2 bg-gray-100 rounded">React.js</span>
            <span className="px-4 py-2 bg-gray-100 rounded">Node.js</span>
            <span className="px-4 py-2 bg-gray-100 rounded">Tailwind css</span>

        </div>

      </section>
      <Footer/>
      
    </>
  )
}

export default About
