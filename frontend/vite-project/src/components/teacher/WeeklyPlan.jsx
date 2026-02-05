import PlanTable from "./PlanTable";

const WeeklyPlan = () => {
  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Weekly Teaching Plan</h2>
        <button className="bg-green-600 text-white px-4 py-2 rounded">
          + Add Task
        </button>
      </div>

      <div className="flex gap-4 mb-4">
        <button className="px-4 py-2 bg-blue-100 text-blue-600 rounded">
          Saturday
        </button>
        <button className="px-4 py-2 bg-gray-100 rounded">
          Sunday
        </button>
      </div>

      <PlanTable />
    </div>
  );
};

export default WeeklyPlan;
