import React, { useState } from "react";

function CreatePlanbook() {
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
    <div className="min-h-screen bg-gray-100 flex justify-center items-start p-6">
      <div className="bg-white w-full max-w-xl border rounded-lg shadow-sm p-6">
        
        {/* Name */}
        <label className="block font-medium mb-1">Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2 mb-1"
        />
        <p className="text-sm text-gray-500 mb-4">
          Examples: 2026 Planbook, Math Tutoring, 3rd Grade
        </p>

        {/* Start Date */}
        <label className="block font-medium mb-1">Start Date</label>
        <input
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2 mb-1"
        />
        <p className="text-sm text-gray-500 mb-4">
          The first day of your school year
        </p>

        {/* End Date */}
        <label className="block font-medium mb-1">End Date</label>
        <input
          type="date"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2 mb-1"
        />
        <p className="text-sm text-gray-500 mb-4">
          The last day of your school year
        </p>

        {/* Periods Per Day */}
        <label className="block font-medium mb-1">Periods Per Day</label>
        <select
          name="periodsPerDay"
          value={formData.periodsPerDay}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2 mb-1"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
        <p className="text-sm text-gray-500 mb-4">
          The number of periods to show on your calendar.
        </p>

        {/* Rotation */}
        <label className="block font-medium mb-1">Rotation</label>
        <select
          name="rotation"
          value={formData.rotation}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2 mb-4"
        >
          <option>Weekly</option>
          <option>Daily</option>
          <option>Custom</option>
        </select>
        <p className="text-sm text-gray-500 mb-4">
          What type of schedule does your school use?
        </p>

        {/* Advanced Options */}
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-blue-600 text-sm mb-4"
        >
          + Show Advanced Options
        </button>

        {showAdvanced && (
          <div className="border p-3 rounded mb-4 text-sm text-gray-600">
            Advanced options can be added here later.
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            ✔ Save
          </button>

          <button className="flex items-center gap-2 bg-gray-200 px-4 py-2 rounded hover:bg-gray-300">
            💾 Save and Add Standards
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreatePlanbook;
