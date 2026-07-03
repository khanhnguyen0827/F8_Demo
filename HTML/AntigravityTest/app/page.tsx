import StatCard from "@/components/StatCard";
import RecentDocuments from "@/components/RecentDocuments";
import UsageChart from "@/components/UsageChart";
import {
  FileText,
  Users,
  Clock,
  CheckCircle
} from "lucide-react";

import DtvbSection from "@/components/DtvbSection";

export default function Home() {
  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto pb-12">
      {/* Welcome Section */}
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
          Chào mừng trở lại, <span className="text-evn-blue">Admin</span>
        </h2>
        <p className="text-sm font-medium text-slate-500">
          Hệ thống dOffice hiện có <span className="text-evn-blue font-bold tabular-nums">12</span> văn bản mới cần xử lý trong ngày hôm nay.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Tổng văn bản"
          value="1,284"
          icon={FileText}
          trend="+12%"
          trendType="up"
          color="blue"
        />
        <StatCard
          label="Văn bản đến"
          value="342"
          icon={Clock}
          trend="+5%"
          trendType="up"
          color="orange"
        />
        <StatCard
          label="Đã hoàn thành"
          value="892"
          icon={CheckCircle}
          trend="-2%"
          trendType="down"
          color="green"
        />
        <StatCard
          label="Người dùng"
          value="56"
          icon={Users}
          color="red"
        />
      </div>

      {/* DTVB Section (New) */}
      <DtvbSection />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          <RecentDocuments />
        </div>
        <div className="space-y-8">
          <UsageChart />
          <div className="bg-evn-blue rounded-3xl p-6 text-white shadow-xl shadow-blue-200 relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700" />
            <h4 className="text-lg font-bold mb-2 relative z-10">Báo cáo Mùa Khô 2026</h4>
            <p className="text-white/80 text-xs mb-6 leading-relaxed relative z-10 font-medium">
              Hướng dẫn triển khai các biện pháp tiết kiệm điện và đảm bảo cung cấp điện ổn định trong các tháng cao điểm.
            </p>
            <button className="w-full py-3 bg-white text-evn-blue font-bold rounded-xl text-xs uppercase tracking-widest hover:bg-slate-50 transition-all relative z-10">
              Xem tài liệu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
