"use client";

import React from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from "recharts";

const data = [
  { name: "Thứ 2", value: 45 },
  { name: "Thứ 3", value: 52 },
  { name: "Thứ 4", value: 38 },
  { name: "Thứ 5", value: 65 },
  { name: "Thứ 6", value: 48 },
  { name: "Thứ 7", value: 24 },
  { name: "Chủ nhật", value: 12 },
];

export default function UsageChart() {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 flex flex-col h-[400px]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-lg font-bold text-slate-800 tracking-tight">Thống kê văn bản tuần này</h3>
          <p className="text-xs text-slate-500 font-medium">Khối lượng công việc theo ngày</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-evn-blue" />
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Tổng lưu lượng</span>
        </div>
      </div>

      <div className="flex-1 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: "#64748b", fontSize: 10, fontWeight: 600 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: "#64748b", fontSize: 10, fontWeight: 600 }}
            />
            <Tooltip 
              cursor={{ fill: "#f8fafc" }}
              contentStyle={{ 
                backgroundColor: "#fff", 
                borderRadius: "12px", 
                border: "1px solid #e2e8f0", 
                boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                padding: "8px 12px"
              }}
              labelStyle={{ fontWeight: 700, color: "#1e293b", marginBottom: "4px", fontSize: "12px" }}
              itemStyle={{ fontSize: "12px", fontWeight: 600, color: "#005AAB" }}
            />
            <Bar 
              dataKey="value" 
              radius={[6, 6, 0, 0]} 
              barSize={32}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.value > 50 ? "#005AAB" : entry.value > 30 ? "#3385cc" : "#94a3b8"} 
                  className="transition-all duration-300 hover:opacity-80"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
