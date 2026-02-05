import React from 'react'
import Logout from './Logout';
// icons

import { FaRegBell } from "react-icons/fa";
import { FaRegMessage } from "react-icons/fa6";
import { IoMdLogOut } from "react-icons/io";
import {useState, useEffect, useRef} from "react";
import { CiSettings } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
import { FaUserEdit } from "react-icons/fa";

// Navigate
import { useNavigate } from 'react-router-dom';
import { MdOutlineFiberSmartRecord } from "react-icons/md"

// pages
import ProfileMainPage from '../../pages/teacher/Profile/ProfileMainPage';
import EditProfileMainPage from '../../pages/teacher/EditProfile/EditProfileMainPage';
import SettingMainPage from '../../pages/teacher/Setting/SettingMainPage';
import WeeklyPlansMainPage from '../../pages/teacher/PrepareWeeklyPlans/WeeklyPlansMainPage';
import Sidebar from './Sidebar';

function Topbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(()=>{
    const handleClickOutside = (event) => {
      if(
        dropdownRef.current && !dropdownRef.current.contains(event.target)
      )
      {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>{
      document.removeEventListener("mousedown", handleClickOutside);
    };
  },[]);

  return (
    <header className='flex justify-between items-center bg-white px-5 py-3 shadow'>
         <div className="flex items-center gap-2">
    <img
      src="/logo.png"   
      alt="EduPlan Logo"
      className="w-8 h-8"
    />
    <h1 className="text-2xl font-bold text-blue-600">EduPlan</h1>
  </div>
        <div className='flex items-center gap-4'>
             <button className="text-gray-600 hover:text-blue-600 font-medium">
          Home
        </button>



            <button className="relative text-gray-600 hover:text-blue-600">
          <FaRegBell className="fa-regular fa-bell text-lg" />
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>
         <button className="relative text-gray-600 hover:text-blue-600">
          <FaRegMessage className="fa-regular fa-bell text-lg" />
          
        </button>

           <span className="text-gray-700 font-medium">Teacher</span>
           <div className='relative'>
            {/* profile */}
            <div
             onClick = {() => setOpen(!open)} className='w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold cursor-pointer select-none'> T

            </div>
            { open && (

              <div ref={dropdownRef} className='absolute right-0 mt-2 w-52 bg-white shadow-xl rounded-xl  border z-50'>
                <ul className='px-2 text-sm text-gray-700'>
                  <li className='flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer transition' onClick = {() =>{
                    navigate("/teacher/profile")
                    setOpen(false);
                  }
                  }     >
                    <CgProfile className='text-lg text-blue-500'/>Profile
                  </li>
                  <li className='flex items-center gap-3 px-4 py-1 hover:bg-gray-100 cursor-pointer'
                   onClick={() => {
                    navigate("/teacher/edit-profile")
                    setOpen(false)
                   }
                   }>
                   <FaUserEdit className='text-lg text-blue-500' /> Edit Profile
                  </li>
                  <li className='flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer transiton' onClick={() =>{
                    navigate("/teacher/weekly-plans")
                    setOpen(false);
                  }}>
                    <MdOutlineFiberSmartRecord className='text-lg text-blue-500'/>Prepare Weekly Plans
                  </li>
                  <li className='flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer transition'
                  // onClick={() =>{
                  //   navigate("/teacher/weekly-plans")
                  //   setOpen(false);
                  // }}
                  >
                    <CiSettings className='text-lg text-blue-400'/>Setting
                  </li>
                  <li onClick={()=> {
                    setOpen(false);
                    navigate("/");
                  }} className='flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer transition'>
                   <IoMdLogOut  className='text-lg text-blue-500'/>Logout
                  </li>

                </ul>

              </div>
            )}

           </div>
          
          
            

        </div>

      
    </header>
  )
}

export default Topbar
