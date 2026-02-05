import React, { useState } from "react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Helper function to get start of week (Monday)
const getStartOfWeek = (date) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(d.setDate(diff));
};

function WeeklyCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const startOfWeek = getStartOfWeek(currentDate);

  const weekLabel = startOfWeek.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const nextWeek = () => {
    const d = new Date(currentDate);
    d.setDate(d.getDate() + 7);
    setCurrentDate(d);
  };

  const prevWeek = () => {
    const d = new Date(currentDate);
    d.setDate(d.getDate() - 7);
    setCurrentDate(d);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      {/* Header */}
      <div className="flex items-center justify-center gap-4 mb-4">
        <button onClick={prevWeek} className="px-3 py-1 border rounded">
          ◀
        </button>
        <h2 className="text-xl font-semibold text-blue-700">
          Week of {weekLabel}
        </h2>
        <button onClick={nextWeek} className="px-3 py-1 border rounded">
          ▶
        </button>
      </div>

      {/* Calendar Table */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300">
          <thead>
            <tr>
              {days.map((day) => (
                <th
                  key={day}
                  className="border border-gray-300 p-2 text-blue-600 font-medium text-center"
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {[0, 1].map((row) => (
              <tr key={row}>
                {days.map((day) => (
                  <td
                    key={day}
                    className="border border-gray-300 h-32 align-top p-2"
                  >
                    <button className="text-blue-600 text-sm hover:underline">
                      Edit
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default WeeklyCalendar;
