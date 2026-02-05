import React, { useState, useEffect } from "react";

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

function Calendar() {
  // ✅ Single source of truth
  const [year, setYear] = useState(new Date().getFullYear());
  const [selectedWeek, setSelectedWeek] = useState(null);


  // ✅ Auto update when new year starts
  useEffect(() => {
    const now = new Date();
    const nextYear = new Date(now.getFullYear() + 1, 0, 1);
    const msUntilNextYear = nextYear - now;

    const timer = setTimeout(() => {
      setYear(new Date().getFullYear());
    }, msUntilNextYear);

    return () => clearTimeout(timer);
  }, []);

  const generateDays = (monthIndex) => {
    const firstDay = new Date(year, monthIndex, 1).getDay();
    const lastDate = new Date(year, monthIndex + 1, 0).getDate();
    const days = [];

    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= lastDate; i++) days.push(i);

    return days;
  };

  return (
    <div className="flex justify-center bg-gray-100 min-h-screen p-2">
      <div className="w-full max-w-6xl">
        <h1 className="text-lg md:text-xl font-bold text-center mb-4">
          {year} Planbook
        </h1>

        <div className="grid grid-cols-4 gap-2">
          {months.map((month, idx) => (
            <div key={month} className="bg-white rounded shadow-sm p-1">
              <h3 className="text-center font-semibold text-blue-600 mb-1 text-xs">
                {month}
              </h3>

              {/* <div className="grid grid-cols-7 text-[13px] mt-0.5 gap-[1px] text-center text-gray-800">
                {generateDays(idx).map((day, i) => (
                  <div
                    key={i}
                    className={`w-5 h-5 flex items-center justify-center rounded ${
                      day ? "py-0.5 hover:bg-blue-100 cursor-pointer" : "invisible"
                    }`}
                  >
                    {day}
                  </div>
                ))}

              </div> */}
              <div className="grid grid-cols-7 text-[13px] mt-0.5 gap-[1px] text-center text-gray-800">
  {generateDays(idx).map((day, i) => {
    const weekIndex = Math.floor(i / 7);
    const isSelected = selectedWeek === `${idx}-${weekIndex}`;

    return (
      <div
        key={i}
        onClick={() => day && setSelectedWeek(`${idx}-${weekIndex}`)}
        className={`w-5 h-5 flex items-center justify-center rounded
          ${day ? "cursor-pointer" : "invisible"}
          ${isSelected ? "bg-blue-300 text-white" : "hover:bg-blue-100"}
        `}
      >
        {day}
      </div>
    );
  })}
</div>



            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Calendar;



