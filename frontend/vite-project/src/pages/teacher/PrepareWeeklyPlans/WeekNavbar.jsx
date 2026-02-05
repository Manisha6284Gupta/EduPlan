import React from "react";
import { CalendarDays, BookOpen, Share2 } from "lucide-react";

function WeekNavbar() {
  return (
    <div className="w-full bg-white shadow-sm  px-3 py-1 flex items-center justify-between">
      
      {/* Left Title */}
      <h2 className="text-lg font-semibold text-gray-700">
        Weekly Planner
      </h2>

      {/* Right Menu */}
      <div className="flex items-center gap-6">
        
        {/* Calendar */}
        <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition">
          <CalendarDays size={20} />
          <span className="hidden sm:inline">Calendar</span>
        </button>

        {/* Planbook */}
        <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition">
          <BookOpen size={20} />
          <span className="hidden sm:inline">Planbook</span>
        </button>

        {/* Share */}
        <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition">
          <Share2 size={20} />
          <span className="hidden sm:inline">Share</span>
        </button>

      </div>
    </div>
  );
}

export default WeekNavbar;
