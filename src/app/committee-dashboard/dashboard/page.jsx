"use client";
import { useEffect, useState } from "react";
import Cards from "../components/Cards";
import Charts from "../components/Charts";
import { getDashboardMetrics, getCollection } from "../lib/db";
import { CopyPlus } from "lucide-react";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState({});
  const [donations, setDonations] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [recentExpenses, setRecentExpenses] = useState([]);

  useEffect(() => {
    setMetrics(getDashboardMetrics());
    setDonations(getCollection("donations"));
    
    // Reverse expenses to show newest first for recent table
    const allExpenses = getCollection("expenses");
    setExpenses(allExpenses);
    
    setRecentExpenses([...allExpenses].reverse().slice(0, 5));
  }, []);

  return (
    <div className="p-8 md:p-12 w-full max-w-7xl mx-auto space-y-10 selection:bg-[var(--color-saffron)] selection:text-white">
      
      {/* TOP CARDS */}
      <Cards metrics={metrics} />

      {/* CHARTS */}
      <Charts donations={donations} expenses={expenses} />

      {/* RECENT EXPENDITURES TABLE PREVIEW */}
      <div className="bg-white p-6 rounded-3xl shadow-[0_5px_15px_-5px_rgba(0,0,0,0.05)] border border-gray-100">
        <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
          <h3 className="text-lg font-serif font-bold text-[var(--color-text-dark)] flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
              <CopyPlus size={16} className="text-[var(--color-saffron)]" />
             </div>
             Recent Expenditures
          </h3>
          <a href="/committee-dashboard/expenditure" className="text-[10px] font-black uppercase tracking-widest text-[var(--color-saffron)] hover:text-[var(--color-saffron-light)] transition-colors">
            View All +
          </a>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="py-4 px-6 text-[10px] uppercase text-gray-400 font-black tracking-widest">Date</th>
                <th className="py-4 px-6 text-[10px] uppercase text-gray-400 font-black tracking-widest">Event</th>
                <th className="py-4 px-6 text-[10px] uppercase text-gray-400 font-black tracking-widest">Category</th>
                <th className="py-4 px-6 text-[10px] uppercase text-gray-400 font-black tracking-widest">Description</th>
                <th className="py-4 px-6 text-[10px] uppercase text-gray-400 font-black tracking-widest text-right">Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              {recentExpenses.length > 0 ? (
                recentExpenses.map((exp, idx) => (
                  <tr key={idx} className="border-b border-gray-50/50 hover:bg-gray-50/30 transition-colors group">
                    <td className="py-4 px-6 font-bold text-[11px] text-gray-400 font-inter">
                      {new Date(exp.date || exp.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric'})}
                    </td>
                    <td className="py-4 px-6 font-bold text-xs text-gray-700">{exp.event || "-"}</td>
                    <td className="py-4 px-6">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 uppercase tracking-tighter">
                        {exp.category || "-"}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-medium text-xs text-gray-500 max-w-[200px] truncate">{exp.description || "-"}</td>
                    <td className="py-4 px-6 font-bold text-sm text-[var(--color-text-dark)] text-right font-inter group-hover:text-[var(--color-saffron)] transition-colors">₹{Number(exp.amount||0).toLocaleString('en-IN')}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-10 text-gray-400 font-medium">No recent expenditures.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Footer text inside dashboard content */}
      <div className="text-center pb-8 pt-4 pointer-events-none select-none">
         <p className="text-[var(--color-saffron)] font-serif font-bold text-xl drop-shadow-sm opacity-40">॥ ಶ್ರೀ ರಾಮದೂತಾಯ ನಮ: ॥</p>
      </div>
    </div>
  );
}
