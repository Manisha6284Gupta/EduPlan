import React, { useState } from 'react'
import Topbar from '../../../components/teacher/Topbar'
import Footer from '../../../components/common/Footer'
import WeekNavbar from './WeekNavbar'
// import  { useState } from "react";
import CreatePlanbook from './CreatePlanbook'
import Calendar from '../../../components/calendar/Calendar'
import WeeklyCalendar from '../../../components/calendar/WeeklyCalendar'
import PeriodEditor from '../../../components/calendar/PeriodEditor'


function WeeklyPlansMainPage() {
  const [step, setStep] = useState(1);
   const [formData, setFormData] = useState({
    name: "2026 Planbook",
    startDate: "2026-01-25",
    endDate: "2026-11-25",
    periodsPerDay: 2,
    rotation: "Weekly",
  });

  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
   
  return (
  <div className="min-h-screen bg-gray-100">
    <Topbar />    
    <WeekNavbar />
  
    {step === 1 && (
      <>
      <CreatePlanbook />
      <div className='flex justify-end mt-6'>
        <button
           onClick={() => setStep(2)} className='px-6 py-2 bg-blue-600 text-white rounded-lg'>
            Next
           </button>
      </div>      
      </>
    )}
    {step === 2 && (
      <>
      <Calendar/>
      <div className='flex justify-end mt-6'>
        <button onClick = {() => setStep(1)}
          className='px-6 py-2 border roundedd-lg'>
          Back
        </button>
        <button
           onClick={() => setStep(3)} className='px-6 py-2 bg-blue-600 text-white rounded-lg'>
            Next
           </button>
      </div>      
      </>
    )}

    {step === 3 && (
      <>
      <WeeklyCalendar />
      <div className='flex justify-end mt-6'>
        <button onClick = {() => setStep(2)}
          className='px-6 py-2 border rounded-lg'>
          Back
        </button>
        <button
           onClick={() => setStep(4)} className='px-6 py-2 bg-blue-600 text-white rounded-lg'>
            Next
           </button>
      </div>      
      </>
    )}

    {step === 4 && (
          <>
            {/* <WeeklyCalendar /> */}
            <PeriodEditor />

            <div className="flex justify-start mt-6">
              <button
                onClick={() => setStep(3)}
                className="px-6 py-2 border rounded-lg"
              >
                Back
              </button>
            </div>
          </>
        )}

    


  </div>
);

}

export default WeeklyPlansMainPage
