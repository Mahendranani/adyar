"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LayoutDashboard, HandHeart, Users, ReceiptIndianRupee, Settings, Phone } from "lucide-react";
import { TempleShikharaIcon } from "./DashboardIcons";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { name: "Dashboard", href: "/committee-dashboard/dashboard", icon: LayoutDashboard },
    { name: "Sponsors", href: "/committee-dashboard/sponsors", icon: HandHeart },
    { name: "Committee Members", href: "/committee-dashboard/members", icon: Users },
    { name: "Expenditure", href: "/committee-dashboard/expenditure", icon: ReceiptIndianRupee },
  ];

  return (
    <aside className="w-72 h-screen bg-[var(--color-saffron)] text-white flex flex-col shadow-2xl relative z-20 shrink-0 overflow-y-auto no-scrollbar">
      {/* Decorative Background Pattern - Temple Shikhara Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-auto opacity-[0.03] pointer-events-none z-0 transform rotate-12 scale-150">
        <TempleShikharaIcon className="text-white w-full h-full" />
      </div>

      <div className="relative z-10 p-6 flex-1 flex flex-col">
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-10 pt-4">
          <div className="w-20 h-20 relative mb-4">
            <Image src="/images/logo/hanumanlogo.webp" alt="Temple Logo" fill className="object-contain drop-shadow-lg" />
          </div>
          <h2 className="text-center font-serif text-lg font-bold leading-tight drop-shadow-sm">
            Adyar Sri<br/>Veeranjaneya Swamy<br/>Temple
          </h2>
          <div className="w-12 h-1 bg-white/30 rounded-full mt-3 mb-1"></div>
          <p className="text-xs uppercase tracking-widest font-semibold text-white/80">Committee Dashboard</p>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-2">
          {links.map((link) => {
            const isActive = pathname === link.href || (pathname.includes('/committee-dashboard/') && link.href !== '/committee-dashboard/dashboard' && pathname.startsWith(link.href));
            const Icon = link.icon;
            
            return (
              <Link 
                key={link.name} 
                href={link.href}
                className={`flex items-center gap-4 px-6 py-4 font-medium transition-all duration-300 group relative overflow-hidden ${
                  isActive 
                    ? "text-white scale-105" 
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
              >
                {isActive && (
                  <div className="absolute bottom-1 left-6 right-6 h-0.5 bg-white/40 rounded-full animate-fade-in"></div>
                )}
                <Icon size={18} className={`${isActive ? "text-white" : "text-white/50"} group-hover:scale-110 transition-transform`} />
                <span className="tracking-wide text-sm">{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Priest Contact Card */}
        <div className="mt-8 relative z-20">
          <div className="bg-[#f0dfd1] rounded-2xl p-4 shadow-lg flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-sm mb-3">
              <Image src="/images/hanuman.jpg" alt="Priest" width={64} height={64} className="object-cover w-full h-full" />
            </div>
            <h4 className="font-serif font-bold text-[var(--color-text-dark)] leading-tight mb-1 text-sm">
              Vedamurthi Sri Sitarama Acharya
            </h4>
            <p className="text-[10px] uppercase font-semibold text-[var(--color-saffron)] px-2">Temple Chief Priest & Spiritual Advisor</p>
            
            <a href="tel:+919845267451" className="mt-4 flex items-center justify-center gap-2 w-full py-2 bg-white rounded-xl text-sm font-bold text-[var(--color-text-dark)] shadow-sm hover:shadow-md transition-shadow">
              <Phone size={14} className="text-[var(--color-saffron)]" />
              +91 98452 67451
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
