"use client";
import { useEffect, useState } from "react";
import Table from "../components/Table";
import { getCollection } from "../lib/db";
import * as XLSX from "xlsx";
import { Search, Download, Filter, Globe2 } from "lucide-react";

export default function DonationsPage() {
  const [donations, setDonations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterDate, setFilterDate] = useState("");
  const [lang, setLang] = useState("en"); // "en" or "kn"

  useEffect(() => {
    setDonations(getCollection("donations"));
  }, []);

  const handleDownloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(
      filteredDonations.map(d => ({
        "Name": d.name,
        "Phone": d.phone,
        "Category": d.category,
        "Amount": d.amount,
        "Email": d.email || "",
        "Date": d.date || d.createdAt,
        "Language used": d.language || "en"
      }))
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Donations");
    XLSX.writeFile(workbook, `Temple_Donations_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const filteredDonations = donations.filter(d => {
    const matchName = (d.name || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = filterCategory === "All" || d.category === filterCategory;
    const matchDate = filterDate === "" || (d.date || d.createdAt).includes(filterDate);
    return matchName && matchCat && matchDate;
  });

  const translations = {
    en: {
      name: "Donor Name", amount: "Amount (₹)", phone: "Phone", category: "Category", email: "Email", date: "Date", lang: "Form Lang"
    },
    kn: {
      name: "ದಾನಿದಾರರ ಹೆಸರು", amount: "ಮೊತ್ತ (₹)", phone: "ದೂರವಾಣಿ", category: "ವರ್ಗ", email: "ಇಮೇಲ್", date: "ದಿನಾಂಕ", lang: "ಭಾಷೆ"
    }
  };

  const columns = [
    { header: translations[lang].name, render: (row) => <span className="font-bold text-[var(--color-text-dark)]">{row.name}</span> },
    { header: translations[lang].phone, accessor: "phone" },
    { header: translations[lang].category, render: (row) => (
      <span className="bg-orange-100 text-[var(--color-saffron)] px-3 py-1 rounded-full text-xs font-bold border border-orange-200">
        {row.category}
      </span>
    )},
    { header: translations[lang].amount, render: (row) => <span className="text-[var(--color-saffron)] font-bold text-lg leading-none">₹{Number(row.amount).toLocaleString('en-IN')}</span> },
    { header: translations[lang].email, accessor: "email" },
    { header: translations[lang].date, render: (row) => new Date(row.date || row.createdAt).toLocaleDateString('en-GB') },
    { header: translations[lang].lang, accessor: "language", render: (row) => <span className="uppercase font-bold text-gray-400">{row.language || 'en'}</span> }
  ];

  return (
    <div className="p-8 md:p-12 w-full max-w-7xl mx-auto space-y-8 min-h-full">
      
      {/* Settings Row */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-6 rounded-3xl shadow-[0_5px_15px_-5px_rgba(0,0,0,0.05)] border border-gray-100">
        
        {/* Search & Filters */}
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <div className="relative group flex-1 md:w-64 min-w-[200px]">
             <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[var(--color-saffron)] transition-colors" />
             <input 
               type="text" 
               placeholder="Search by name..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/50 focus:border-[var(--color-saffron)] outline-none text-sm transition-all"
             />
          </div>

          <div className="relative flex-1 md:w-48 min-w-[150px]">
            <select 
              value={filterCategory} 
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full appearance-none pl-4 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/50 focus:border-[var(--color-saffron)] outline-none text-sm font-semibold text-gray-600 transition-all cursor-pointer"
            >
              <option value="All">All Categories</option>
              {Array.from(new Set(donations.map(d => d.category))).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <Filter size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative flex-1 md:w-40 min-w-[140px]">
            <input 
              type="date" 
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="w-full pl-4 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/50 focus:border-[var(--color-saffron)] outline-none text-sm font-semibold text-gray-600 transition-all"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t border-gray-100 md:border-none">
           <button 
             onClick={() => setLang(lang === "en" ? "kn" : "en")}
             className="px-4 py-2.5 rounded-xl border2 border-gray-200 bg-white shadow-sm flex items-center gap-2 hover:bg-gray-50 text-sm font-bold text-[var(--color-text-dark)] transition-all"
           >
             <Globe2 size={18} className="text-[var(--color-saffron)]"/>
             {lang === "en" ? "A / ಕ" : "ಕ / A"}
           </button>
           
           <button 
             onClick={handleDownloadExcel}
             className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-green-600 to-green-500 text-white font-bold text-sm shadow-[0_5px_15px_-5px_rgba(22,163,74,0.4)] flex items-center gap-2 hover:-translate-y-0.5 transition-all"
           >
             <Download size={18}/>
             Download Excel
           </button>
        </div>
      </div>

      <Table columns={columns} data={filteredDonations} emptyMessage="No donations found matching criteria." />

    </div>
  );
}
