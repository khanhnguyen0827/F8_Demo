"use client";

import React from "react";
import { 
  LayoutDashboard, 
  FileText, 
  Layers, 
  Briefcase, 
  ChevronRight,
  Settings,
  HelpCircle
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, active: true },
  { name: "Văn bản đến", icon: FileText, active: false },
  { name: "Hồ sơ công việc", icon: Layers, active: false },
  { name: "Quản lý nhiệm vụ", icon: Briefcase, active: false },
];

export default function Sidebar() {
  return (
    <div className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col fixed left-0 top-0 z-20">
      {/* Logo Header */}
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="w-10 h-10 bg-evn-blue rounded-lg flex items-center justify-center text-white font-bold text-xl">
          E
        </div>
        <div>
          <h1 className="text-evn-blue font-bold text-lg leading-tight uppercase">dOffice</h1>
          <p className="text-slate-400 text-xs font-medium tracking-wider uppercase">EVN Group</p>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="flex-1 py-6 px-4 space-y-8 overflow-y-auto">
        <div>
          <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
            Menu Chính
          </p>
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.name}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group text-sm font-medium",
                  item.active 
                    ? "bg-evn-blue text-white shadow-lg shadow-blue-100" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-evn-blue"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn("w-5 h-5", item.active ? "text-white" : "text-slate-400 group-hover:text-evn-blue")} />
                  <span>{item.name}</span>
                </div>
                {item.active && <ChevronRight className="w-4 h-4" />}
              </button>
            ))}
          </nav>
        </div>

        <div>
          <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
            Hệ thống
          </p>
          <nav className="space-y-1">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-evn-blue text-sm font-medium transition-all group">
              <Settings className="w-5 h-5 text-slate-400 group-hover:text-evn-blue" />
              <span>Cấu hình</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-evn-blue text-sm font-medium transition-all group">
              <HelpCircle className="w-5 h-5 text-slate-400 group-hover:text-evn-blue" />
              <span>Trợ giúp</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-xl p-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-200" />
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-slate-700 truncate">Nguyễn Văn Khách</p>
            <p className="text-[10px] text-slate-500 truncate">Quản trị viên hệ thống</p>
          </div>
        </div>
      </div>
    </div>
  );
}
