// // const DayCell = ({ day, month, year }) => {
// //   const handleClick = () => {
// //     const date = new Date(year, month, day);
// //     console.log("Selected Date:", date.toDateString());
// //     // Later: open weekly planner modal
// //   };

// //   return (
// //     <span
// //       onClick={handleClick}
// //       className="text-center text-sm cursor-pointer text-blue-800 hover:bg-blue-100 rounded"
// //     >
// //       {String(day).padStart(2, "0")}
// //     </span>
// //   );
// // };

// // export default DayCell;



// const DayCell = ({ day, month, year, selectedWeek, setSelectedWeek }) => {

//   const handleClick = () => {
//     const clickedDate = new Date(year, month, day);

//     // Get Sunday (start of week)
//     const startOfWeek = new Date(clickedDate);
//     startOfWeek.setDate(clickedDate.getDate() - clickedDate.getDay());

//     // Generate 7 days
//     const week = [];
//     for (let i = 0; i < 7; i++) {
//       const d = new Date(startOfWeek);
//       d.setDate(startOfWeek.getDate() + i);
//       week.push(d.toDateString());
//     }

//     setSelectedWeek(week);
//     console.log("Selected Week:", week);
//   };

//   const isSelected =
//     selectedWeek &&
//     selectedWeek.includes(new Date(year, month, day).toDateString());

//   return (
//     <span
//       onClick={handleClick}
//       className={`
//         w-7 h-7 flex items-center justify-center
//         text-xs cursor-pointer rounded
//         ${
//           isSelected
//             ? "bg-blue-600 text-white"
//             : "text-blue-800 hover:bg-blue-100"
//         }
//       `}
//     >
//       {day}
//     </span>
//   );
// };

// export default DayCell;


const DayCell = ({ day, month, year, selectedWeek, setSelectedWeek }) => {
  const handleClick = () => {
    const clickedDate = new Date(year, month, day);

    // Get Sunday as start of week
    const startOfWeek = new Date(clickedDate);
    startOfWeek.setDate(clickedDate.getDate() - clickedDate.getDay());

    // Generate full week
    const week = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      return d.toDateString();
    });

    setSelectedWeek(week);
    console.log("Selected Week:", week);
  };

  const currentDateString = new Date(year, month, day).toDateString();
  const isSelected = selectedWeek.includes(currentDateString);

  return (
    <span
      onClick={handleClick}
      className={`w-6 h-6 flex items-center justify-center
        text-[11px] cursor-pointer rounded
        ${
          isSelected
            ? "bg-blue-600 text-white"
            : "text-blue-800 hover:bg-blue-100"
        }`}
    >
      {String(day).padStart(2, "0")}
    </span>
  );
};

export default DayCell;
