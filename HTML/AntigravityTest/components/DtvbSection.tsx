'use client';

import React, { useEffect, useState } from 'react';
import { 
  FileEdit, 
  Send, 
  CheckCircle2, 
  Clock, 
  MoreHorizontal,
  ArrowUpRight,
  Loader2
} from 'lucide-react';

interface DtvbRecord {
  id: number;
  type: string;
  title: string;
  unit: string;
  department: string;
  author: string;
  status: string;
  date: string;
}

interface DtvbStats {
  summary: {
    total: number;
    incoming: number;
    completed: number;
    users: number;
    dtvb: {
      total: number;
      drafting: number;
      waiting: number;
      issued: number;
    }
  };
  dtvb_records: DtvbRecord[];
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Đang soạn thảo': return 'bg-slate-100 text-slate-600 border-slate-200';
    case 'Đang xin ý kiến': return 'bg-blue-50 text-evn-blue border-blue-100';
    case 'Chờ phê duyệt': return 'bg-amber-50 text-amber-600 border-amber-100';
    case 'Đã ban hành': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
    default: return 'bg-slate-100 text-slate-600 opacity-60';
  }
};

export default function DtvbSection() {
  const [data, setData] = useState<DtvbStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/dashboard/stats')
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch stats:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12 bg-white rounded-3xl border border-slate-100 shadow-sm">
        <Loader2 className="w-8 h-8 text-evn-blue animate-spin" />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <FileEdit className="w-5 h-5 text-evn-blue" />
            Đăng ký Dự thảo Văn bản (DUTHAOVANBAN)
          </h3>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Thống kê & Danh sách chi tiết (API Mock)</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-evn-blue/5 text-evn-blue hover:bg-evn-blue hover:text-white rounded-xl text-sm font-bold transition-all duration-300 border border-evn-blue/10">
          Xem tất cả <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* DTVB Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Tổng số dự thảo', value: data.summary.dtvb.total, icon: FileEdit, color: 'blue' },
          { label: 'Đang soạn thảo', value: data.summary.dtvb.drafting, icon: Clock, color: 'slate' },
          { label: 'Chờ phê duyệt', value: data.summary.dtvb.waiting, icon: Send, color: 'amber' },
          { label: 'Đã hoàn thành', value: data.summary.dtvb.issued, icon: CheckCircle2, color: 'emerald' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl bg-${stat.color}-50 text-${stat.color}-600`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{stat.label}</p>
                <p className="text-lg font-bold text-slate-700 tabular-nums">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* DTVB Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 font-bold text-[11px] text-slate-400 uppercase tracking-widest italic">
                <th className="px-6 py-4">Loại</th>
                <th className="px-6 py-4">Nội dung dự thảo</th>
                <th className="px-6 py-4">Đơn vị / Phòng ban</th>
                <th className="px-6 py-4">Người trình</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4 text-center">Tác vụ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {data.dtvb_records.map((item) => (
                <tr key={item.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${item.type === 'Nội bộ' ? 'bg-purple-50 text-purple-600 border border-purple-100' : 'bg-evn-blue/5 text-evn-blue border border-evn-blue/10'}`}>
                      {item.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 max-w-md">
                    <p className="text-sm font-bold text-slate-700 line-clamp-1 group-hover:text-evn-blue transition-colors">
                      {item.title}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">Ngày tạo: {item.date}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-bold text-slate-600">{item.unit}</p>
                    <p className="text-[10px] text-slate-400">{item.department}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 border border-slate-200">
                        {item.author.split(' ').pop()?.charAt(0)}
                      </div>
                      <span className="text-xs font-bold text-slate-600">{item.author}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-evn-blue shadow-sm hover:shadow border border-transparent hover:border-slate-100 transition-all">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
