import React from "react";
import { type LucideIcon } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendType?: "up" | "down" | "neutral";
  color?: "blue" | "green" | "orange" | "red";
}

export default function StatCard({ 
  label, 
  value, 
  icon: Icon, 
  trend, 
  trendType = "neutral",
  color = "blue" 
}: StatCardProps) {
  
  const colorMap = {
    blue: "bg-blue-50 text-evn-blue border-blue-100",
    green: "bg-emerald-50 text-emerald-600 border-emerald-100",
    orange: "bg-orange-50 text-orange-600 border-orange-100",
    red: "bg-red-50 text-red-600 border-red-100",
  };

  const iconColorMap = {
    blue: "bg-evn-blue text-white",
    green: "bg-emerald-500 text-white",
    orange: "bg-orange-500 text-white",
    red: "bg-red-500 text-white",
  };

  return (
    <div className={cn(
      "p-6 rounded-2xl border bg-white card-shadow flex items-start justify-between transition-all hover:scale-[1.02] cursor-default duration-300",
      "hover:shadow-xl hover:shadow-slate-200/50"
    )}>
      <div className="space-y-3">
        <p className="text-slate-500 text-sm font-semibold tracking-tight uppercase">{label}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-3xl font-bold text-slate-800 tracking-tighter">{value}</h3>
          {trend && (
            <span className={cn(
              "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter",
              trendType === "up" ? "bg-emerald-100 text-emerald-600" : 
              trendType === "down" ? "bg-red-100 text-red-600" : 
              "bg-slate-100 text-slate-500"
            )}>
              {trend}
            </span>
          )}
        </div>
      </div>
      
      <div className={cn(
        "w-12 h-12 rounded-xl flex items-center justify-center p-2.5 shadow-lg shadow-current/10",
        iconColorMap[color]
      )}>
        <Icon className="w-full h-full stroke-[2.5]" />
      </div>
    </div>
  );
}
