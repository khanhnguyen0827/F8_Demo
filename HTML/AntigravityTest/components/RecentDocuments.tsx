import React from "react";
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  MoreHorizontal 
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const documents = [
  { 
    id: "VB-2026-001", 
    title: "Báo cáo vận hành lưới điện quý I/2026", 
    type: "Văn bản đến", 
    date: "27/03/2026", 
    status: "Đang xử lý", 
    statusColor: "orange" 
  },
  { 
    id: "HS-2026-045", 
    title: "Hồ sơ quyết toán dự án Trạm biến áp 500kV", 
    type: "Hồ sơ công việc", 
    date: "26/03/2026", 
    status: "Đã hoàn thành", 
    statusColor: "green" 
  },
  { 
    id: "VB-2026-012", 
    title: "Thông báo điều chỉnh phụ tải khu vực Miền Bắc", 
    type: "Văn bản đi", 
    date: "25/03/2026", 
    status: "Mới", 
    statusColor: "blue" 
  },
  { 
    id: "VB-2026-009", 
    title: "Chỉ thị tiết kiệm điện mùa khô 2026", 
    type: "Văn bản đến", 
    date: "24/03/2026", 
    status: "Quá hạn", 
    statusColor: "red" 
  },
];

export default function RecentDocuments() {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-800 tracking-tight">Văn bản & Hồ sơ gần đây</h3>
          <p className="text-xs text-slate-500 font-medium">Cập nhật 5 phút trước</p>
        </div>
        <button className="text-evn-blue hover:bg-evn-blue/5 px-4 py-2 rounded-xl text-xs font-bold transition-all border border-slate-100 uppercase tracking-wider">
          Xem tất cả
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50">
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mã số / Tiêu đề</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest hidden md:table-cell">Loại</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest hidden sm:table-cell">Ngày cập nhật</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Trạng thái</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Tác vụ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {documents.map((doc) => (
              <tr key={doc.id} className="hover:bg-slate-50/50 transition-colors group cursor-default">
                <td className="px-6 py-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 shrink-0 group-hover:bg-evn-blue/10 group-hover:text-evn-blue transition-all">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-bold text-slate-800 leading-snug truncate group-hover:text-evn-blue transition-colors">
                        {doc.title}
                      </p>
                      <p className="text-xs text-slate-400 font-medium mt-1 uppercase tracking-wider tabular-nums">{doc.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 hidden md:table-cell">
                  <span className="text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">
                    {doc.type}
                  </span>
                </td>
                <td className="px-6 py-5 hidden sm:table-cell">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="text-xs font-medium tabular-nums">{doc.date}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex justify-center">
                    <span className={cn(
                      "text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter shadow-sm",
                      doc.statusColor === "green" ? "bg-emerald-100 text-emerald-600 border border-emerald-200" :
                      doc.statusColor === "orange" ? "bg-orange-100 text-orange-600 border border-orange-200" :
                      doc.statusColor === "red" ? "bg-red-100 text-red-600 border border-red-200" :
                      "bg-blue-100 text-evn-blue border border-blue-200"
                    )}>
                      {doc.status}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5 text-right">
                  <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
