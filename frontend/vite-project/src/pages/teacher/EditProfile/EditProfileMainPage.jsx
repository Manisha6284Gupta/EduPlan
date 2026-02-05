import React from 'react'
import Topbar from '../../../components/teacher/Topbar'
import Footer from '../../../components/common/Footer'

// import {FiArrowLeft} from "react-icons/fi";
// import {FiCamera} from "react-icons-/fi";
// import { FiLock } from "react-icons/fi";


function EditProfileMainPage() {
  return (
    <div>
        <Topbar/>
        {/*  */}
        <div className='min-h-screen bg-gray-100 flex items-center justify-center px-4'>
            {/* card */}
            <div className='w-full max-w-5xl bg-white rounded-2xl shadow-lg overflow-hidden'>
                {/* header */}
                <div className='flex items-center gap-3 px-6 border-b'>
                    <h2 className='text-xl font-semibold text-gray-800'>Edit Profile</h2>

                </div>
                {/* body */}
                <div className='grid grid-cols-1 md:grid-cols-3'>
                    {/* Left section */}
                    <div className='flex flex-col items-center justify-center p-6 border-r'>
                        <div className='w-40 h-40 rounded-full bg-gray-200 flex items-center justify-content'>
                            <img src="" alt="Profile" />
                        </div>
                        <button className='mt-4 flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-lg shadow-sm hover:bg-blue-200'>
                            Upload New Photo
                        </button>
                     </div>
                    {/* right section */}
                    <div className='col-span-2 p-6'>
                        <h3 className='text-lg font-semibold text-gray-700 mb-6'>
                            Profile Information
                        </h3>
                        {/* Name fields */}
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'>
                            <input
                             type="text" 
                             placeholder='First Name'
                             className='border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                            />

                            <input 
                            type="email"
                            placeholder='Email'
                            className='w-full border rounded-lg px-4 py-2 focus:outlline-none focus:ring-2 focus:ring-blue-500' />

                        </div>
                        {/* Change password */}
                        <div className='flex items-center justify-between border rounded-lg px-4 py-2 mb-8'>
                            <div className='flex items-center gap-2 text-gray-600'>
                                Change Password

                            </div>
                            <button className='text-blue-600 font-medium  hover:underline'>Change</button>

                        </div>

                        <div className='flex justify-end gap-4'>
                            <button className='px-6 py-2 border rounded-lg text-gray-600 hover:bg-gray-100'>
                                Cancel
                            </button>
                            <button className='px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700'>
                                Save Changes
                            </button>

                        </div>

                    </div>

                    </div>
               
               

            </div>
            
        </div>

        <Footer/>
      
    </div>
  )
}

export default EditProfileMainPage
