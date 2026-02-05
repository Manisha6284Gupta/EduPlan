import React from 'react'

function Sidebar() {
  return (
   <aside className='w-64 bg-white shadow-md  '>
    <div className='p-6 text-2xl font-bold text-blue-600'>
        EduPlan
    </div>
    <nav className='px-4 space-y-2'>
        <button className="w-full text-left px-4 py-2 rounded bg-blue-100 text-blue-600">
            Dashboard
        </button>
        <button className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded">
            My Plans

        </button>
        <button className='w-full text-left px-4 py-2 hover:bg-gray-100 rounded'>
            Messages
        </button>
        <button className='w-full text-left px-4 py-2 hover:bg-gray-100 rounded'>
            Messages
        </button>

    </nav>

   </aside>

  )
}

export default Sidebar
