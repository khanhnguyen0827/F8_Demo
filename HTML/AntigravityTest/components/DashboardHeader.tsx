"use client";

import React from "react";
import { 
  Bell, 
  Search, 
  Calendar,
  User,
  LogOut
} from "lucide-react";

export default function DashboardHeader() {
  const currentDate = new Date().toLocaleDateString('vi-VN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-10 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 text-slate-500">
        <Calendar className="w-4 h-4 text-evn-blue" />
        <span className="text-xs font-semibold capitalize">{currentDate}</span>
      </div>

      <div className="flex-1 max-w-md mx-8">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-evn-blue transition-colors" />
          <input 
            type="text" 
            placeholder="Tìm kiếm văn bản, hồ sơ..." 
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-evn-blue/20 focus:border-evn-blue transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2.5 text-slate-400 hover:text-evn-blue hover:bg-evn-blue/5 rounded-xl transition-all">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full" />
        </button>
        
        <div className="h-8 w-[1px] bg-slate-200 mx-2" />
        
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-800 leading-tight">Admin dOffice</p>
            <p className="text-[10px] font-medium text-emerald-600 uppercase tracking-wider">Trực tuyến</p>
          </div>
          <button className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 hover:text-evn-blue hover:bg-evn-blue/5 transition-all border border-slate-200">
            <User className="w-5 h-5" />
          </button>
          <button className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
