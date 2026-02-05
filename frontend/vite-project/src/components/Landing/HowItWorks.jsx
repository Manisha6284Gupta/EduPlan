import React from 'react'
import teacher from "../../../images/teacher.png"

function HowItWorks() {
  return (
    <section className='bg-gray-50 px-10 py-16'>
      <h2 className='text-3xl font-bold text-center mb-10'>
        How It Works
      </h2>
      <div className='grid md:grid-cols-3 gap-8'>
        {/* div1 */}
        <div className='bg-white p-6 rounded shadow'>
          <h3 className='font-bold mb-3'>Admin</h3>
          <ul className='text-sm text-gray-600 space-y-2'>
            <li>Monitor submissions</li>
            <li>Send reminder</li>
            <li>Generate reports</li>

          </ul>

        </div>
        {/* div2 */}
          <div className='bg-white p-6 rounded shadow'>
          <h3 className='font-bold mb-3'>Teacher</h3>
          <img src="/images/teacher.png" alt="image" className='h-40 w-60 items-center justify-center' />
          <ul className='text-sm text-gray-600 space-y-2'>
            <li>Upload Weekly plans</li>
            <li>Divide tasks (sat-sun)</li>
            <li>Receive reminders</li>

          </ul>

        </div>
        {/* div3 */}
          <div className='bg-white p-6 rounded shadow'>
          <h3 className='font-bold mb-3'>Admin Review</h3>
          <ul className='text-sm text-gray-600 space-y-2'>
            <li>Review plans</li>
            <li>Approve / Reject</li>
            <li>Send feedback</li>

          </ul>

        </div>

      </div>
      
    </section>
  )
}

export default HowItWorks
