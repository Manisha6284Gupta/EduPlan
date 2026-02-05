import React from 'react'

const PlanTable = () => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Subject</th>
            <th className="p-2 border">Topic</th>
            <th className="p-2 border">Class</th>
            <th className="p-2 border">Duration</th>
            <th className="p-2 border">Remarks</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="p-2 border">Mathematics</td>
            <td className="p-2 border">Quadratic Equations</td>
            <td className="p-2 border">Grade 9</td>
            <td className="p-2 border">1 Hour</td>
            <td className="p-2 border">Introduce basics</td>
          </tr>
        </tbody>
      </table>

      <div className="flex justify-end gap-4 mt-4">
        <button className="px-4 py-2 border rounded">
          Save Draft
        </button>
        <button className="px-4 py-2 bg-blue-600 text-white rounded">
          Submit Plan
        </button>
      </div>
    </div>
  );
};

export default PlanTable;
