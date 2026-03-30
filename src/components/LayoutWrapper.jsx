"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FlashPage from "./FlashPage";

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();
  
  // Check if the current route is in the committee-dashboard
  const isDashboard = pathname?.startsWith("/committee-dashboard");

  if (isDashboard) {
    return (
      <main className="flex-grow">
        {children}
      </main>
    );
  }

  return (
    <>
      <FlashPage />
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </>
  );
}
