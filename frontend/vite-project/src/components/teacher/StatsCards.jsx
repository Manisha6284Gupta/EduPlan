import React from 'react'

function StatsCards() {
  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
      <div className='bg-white p-5 rounded shadow'>
        <p className='text-gray-500'>Current Week</p>
        <h3 className='font-semibold'>May 4 - May 10</h3>

      </div>
      <div className='bg-white p-5 rounded shadow'>
        <p className='text-gray-500'>Current Week</p>
        <h3 className='font-semibold'>May 4 - May 10</h3>

      </div>
      <div className='bg-white p-5 rounded shadow'>
        <p className='text-gray-500'>Current Week</p>
        <h3 className='font-semibold'>May 4 - May 10</h3>

      </div>
      
    </div>
  )
}

export default StatsCards
