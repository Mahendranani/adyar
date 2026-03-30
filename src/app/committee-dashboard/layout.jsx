"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import { initDB } from "./lib/db";

export default function DashboardLayout({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Initialize DB on first load
    initDB();

    const checkAuth = () => {
      const authStatus = localStorage.getItem("templeAuth");
      const isLoginRoute = pathname === "/committee-dashboard/login";

      if (authStatus === "true") {
        setIsAuthenticated(true);
        if (isLoginRoute) {
          router.push("/committee-dashboard/dashboard");
        }
      } else {
        setIsAuthenticated(false);
        if (!isLoginRoute) {
          router.push("/committee-dashboard/login");
        }
      }
      setIsChecking(false);
    };

    checkAuth();
  }, [pathname, router]);

  // Handle flash of unauthenticated content
  if (isChecking) {
    return (
      <div className="min-h-screen bg-[var(--color-light-cream)] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[var(--color-saffron)] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // If on login page, render without sidebar and header
  if (pathname === "/committee-dashboard/login") {
    return <>{children}</>;
  }

  // Render full dashboard layout
  return (
    <div className="min-h-screen bg-[var(--color-light-cream)] flex font-sans text-[var(--color-text-dark)] overflow-hidden">
      {/* Sidebar - fixed left */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header />
        
        {/* Scrollable page content */}
        <main className="flex-1 overflow-y-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
