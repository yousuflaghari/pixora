import React from "react";

export default function Header({ userInitials, onProfileClick }) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E2E8F0] px-4 py-4 sm:px-8 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo Section */}
        <div>
          <h1 className="text-2xl font-black tracking-tight text-[#00A896]">FIXORA</h1>
          <p className="text-[11px] text-[#64748B] font-bold tracking-wide uppercase">
            Trusted Workers Near You
          </p>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-3">
          
          {/* Notification Button */}
          <button className="p-2.5 rounded-xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#475569] transition relative">
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#FFB703] rounded-full"></span>
            🔔
          </button>
          
          {/* User Profile Avatar */}
          <div 
            onClick={onProfileClick}
            className="w-10 h-10 rounded-xl bg-[#00A896] cursor-pointer hover:opacity-90 flex items-center justify-center font-bold text-white shadow-md uppercase text-sm transition"
          >
            {userInitials}
          </div>

        </div>
      </div>
    </header>
  );
}