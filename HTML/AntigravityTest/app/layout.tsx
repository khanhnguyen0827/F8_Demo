import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import DashboardHeader from "@/components/DashboardHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EVN dOffice Dashboard",
  description: "Trang quản trị nội bộ dOffice EVN",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 flex h-screen overflow-hidden`}>
        <Sidebar />
        <main className="flex-1 ml-64 flex flex-col min-w-0">
          <DashboardHeader />
          <div className="flex-1 overflow-y-auto scroll-smooth">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
