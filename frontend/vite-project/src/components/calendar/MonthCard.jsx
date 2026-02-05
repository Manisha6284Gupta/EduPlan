// import DayCell from "./DayCell";

// const MonthCard = ({ month, year }) => {
//   return (
//     <div className="border border-dashed border-gray-400 p-3 rounded-md">
//       <h2 className="text-center font-semibold text-blue-700 mb-2">
//         {month.name}
//       </h2>

//       <div className="grid grid-cols-7 gap-1">
//         {Array.from({ length: month.days }, (_, i) => (
//           <DayCell
//             key={i}
//             day={i + 1}
//             month={month.monthIndex}
//             year={year}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default MonthCard;



import DayCell from "./DayCell";

const MonthCard = ({ month, year, selectedWeek, setSelectedWeek }) => {
  return (
    <div className="border border-dashed border-gray-300 p-2 rounded">
      <h2 className="text-center text-sm font-semibold text-blue-700 mb-1">
        {month.name}
      </h2>

      <div className="grid grid-cols-7 gap-[2px]">
        {Array.from({ length: month.days }, (_, i) => (
          <DayCell
            key={i}
            day={i + 1}
            month={month.index}
            year={year}
            selectedWeek={selectedWeek}
            setSelectedWeek={setSelectedWeek}
          />
        ))}
      </div>
    </div>
  );
};

export default MonthCard;
