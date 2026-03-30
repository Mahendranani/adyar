"use client";
import { usePathname, useRouter } from "next/navigation";
import { Bell, LogOut, Calendar, Settings } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("templeAuth");
    router.push("/committee-dashboard/login");
  };

  const getPageContext = () => {
    if (pathname.includes("/dashboard")) {
      return {
        title: "Welcome back, Trustee! 👋",
        subtitle: "Manage Donations, Expenses & Temple Activities"
      };
    }
    if (pathname.includes("/sponsors")) {
      return {
        title: "Sponsors & Donations",
        subtitle: "View all event sponsors and their contributions"
      };
    }
    if (pathname.includes("/members")) {
      return {
        title: "Committee Members",
        subtitle: "Meet our dedicated committee members and their responsibilities"
      };
    }
    if (pathname.includes("/expenditure")) {
      return {
        title: "Temple Expenditure",
        subtitle: "Manage and track all expenses related to temple events"
      };
    }
    if (pathname.includes("/donations")) {
      return {
        title: "Donation Records",
        subtitle: "Comprehensive view of all public and direct donations"
      };
    }
    return { title: "Dashboard", subtitle: "" };
  };

  const context = getPageContext();
  const currentMonthYear = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <header className="h-28 px-10 border-b border-gray-200 bg-white shadow-sm flex items-center justify-between shrink-0 relative z-10 w-full overflow-hidden">
      
      {/* Decorative Top Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--color-saffron)] via-[var(--color-gold)] to-[var(--color-saffron)]"></div>

      {/* Left side Titles */}
      <div>
        <h1 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] tracking-tight">
          {context.title}
        </h1>
        <p className="text-gray-500 font-medium text-sm mt-1 flex items-center gap-2">
          {context.subtitle}
        </p>
      </div>

      {/* Right side Controls */}
      <div className="flex items-center gap-4">
        {/* Mock Filter */}
        <div className="flex items-center gap-2 bg-orange-50/50 border border-orange-100 text-[var(--color-saffron)] px-4 py-2.5 rounded-full text-sm font-semibold shadow-[0_2px_10px_rgba(234,88,12,0.05)] cursor-pointer hover:bg-orange-50 transition-colors">
          <Calendar size={16} />
          {currentMonthYear}
        </div>

        {/* Notifications */}
        <button className="relative p-2.5 text-gray-500 hover:bg-gray-100 rounded-full transition-colors border border-gray-100">
          <Bell size={20} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white animate-pulse"></span>
        </button>

        {/* Settings/Logout */}
        <button 
          onClick={handleLogout}
          className="ml-2 flex items-center justify-center p-2.5 bg-red-50 text-red-600 rounded-full hover:bg-red-100 transition-colors border border-red-100 group relative"
          title="Logout"
        >
          <LogOut size={20} className="group-hover:-translate-x-0.5 transition-transform" />
          <span className="sr-only">Logout</span>
        </button>
      </div>
    </header>
  );
}
