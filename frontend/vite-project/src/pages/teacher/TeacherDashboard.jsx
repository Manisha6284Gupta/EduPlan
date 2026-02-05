import React from 'react'

import Sidebar from '../../components/teacher/Sidebar';
import WeeklyPlan from '../../components/teacher/WeeklyPlan';
import StatsCards from '../../components/teacher/StatsCards';
import Topbar from '../../components/teacher/Topbar';
import Navbar from '../../components/common/Navbar';



function TeacherDashboard() {
  return (
    <div className='flex min-h-screen bg-gray-100'>
      {/* <Sidebar/> */}
      {/* Main Content */}
      <div className="flex-1">

        <Topbar/>
        {/* <Navbar/> */}
        <div className='p-6 space-y-6'>
          {/* <StatsCards/>
          <WeeklyPlan/> */}

        </div>

      </div>

    </div>
  )
}

export default TeacherDashboard;
