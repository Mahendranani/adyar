"use client";
import { useEffect, useState } from "react";
import Table from "../components/Table";
import { getCollection, addItem, deleteItem } from "../lib/db";
import { Plus, Trash2, ShieldAlert, CalendarClock, Target, CalendarDays, X } from "lucide-react";

export default function ExpenditurePage() {
  const [expenses, setExpenses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    event: "", category: "Annadanam (Food)", amount: "", description: "", date: ""
  });

  useEffect(() => {
    setExpenses(getCollection("expenses"));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = addItem("expenses", formData);
    setExpenses([newItem, ...expenses]);
    setIsModalOpen(false);
    setFormData({ event: "", category: "Annadanam (Food)", amount: "", description: "", date: "" });
  };

  const handleDelete = (id) => {
    if (confirm("Remove this expense record?")) {
      deleteItem("expenses", id);
      setExpenses(expenses.filter(e => e.id !== id));
    }
  };

  const categories = ["Annadanam (Food)", "Pooja Expenses", "Transport", "Decorations", "Bhajans / Cultural Programs", "Others"];

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const thisMonthExpenses = expenses.filter(e => {
    const d = new Date(e.date || e.createdAt);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalExp = expenses.reduce((acc, e) => acc + Number(e.amount || 0), 0);
  const monthExp = thisMonthExpenses.reduce((acc, e) => acc + Number(e.amount || 0), 0);
  
  const uniqueEventsCount = new Set(expenses.map(e => e.event).filter(Boolean)).size || 1; // avoid div by 0
  const avgUpkeep = totalExp / uniqueEventsCount;

  const currentMonthName = new Date().toLocaleString('default', { month: 'long' });

  const cards = [
    { title: "Total Expenditure", value: `₹${totalExp.toLocaleString('en-IN')}`, icon: <ShieldAlert className="text-red-500"/>, bg: "bg-red-50", bd: "border-red-100" },
    { title: `${currentMonthName} Expenses`, value: `₹${monthExp.toLocaleString('en-IN')}`, icon: <CalendarDays className="text-orange-500"/>, bg: "bg-orange-50", bd: "border-orange-100" },
    { title: "Expenses Recorded", value: expenses.length, icon: <CalendarClock className="text-amber-500"/>, bg: "bg-amber-50", bd: "border-amber-100" },
    { title: "Upkeep per Event", value: `₹${Math.round(avgUpkeep).toLocaleString('en-IN')}`, icon: <Target className="text-blue-500"/>, bg: "bg-blue-50", bd: "border-blue-100" },
  ];

  const columns = [
    { header: "Event", render: (row) => <span className="font-bold text-[var(--color-text-dark)]">{row.event || "General"}</span> },
    { header: "Category", render: (row) => (
      <span className="bg-orange-50 text-[var(--color-saffron)] px-3 py-1 rounded-lg text-xs font-bold border border-orange-100 shrink-0 whitespace-nowrap">
        {row.category}
      </span>
    )},
    { header: "Amount", render: (row) => <span className="text-[var(--color-saffron)] font-bold">₹{Number(row.amount).toLocaleString('en-IN')}</span> },
    { header: "Description", render: (row) => <span className="text-sm font-medium text-gray-500 max-w-[200px] truncate block" title={row.description}>{row.description}</span> },
    { header: "Date", render: (row) => <span className="text-gray-500 font-semibold">{new Date(row.date || row.createdAt).toLocaleDateString('en-GB', {day: '2-digit', month: 'short', year: 'numeric'})}</span> }
  ];

  const renderAction = (row) => (
    <button onClick={() => handleDelete(row.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
      <Trash2 size={16} />
    </button>
  );

  return (
    <div className="p-8 md:p-12 w-full max-w-7xl mx-auto space-y-8 min-h-full relative">
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-[0_5px_15px_-5px_rgba(0,0,0,0.05)] border border-gray-100">
        <h2 className="text-lg font-serif font-bold text-[var(--color-text-dark)]">Recent Expenditure Entries</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-saffron-light)] text-white font-bold text-sm shadow-[0_5px_15px_-5px_rgba(234,88,12,0.4)] flex items-center gap-2 hover:-translate-y-0.5 transition-all"
        >
          <Plus size={18}/>
          Add New Expense
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {cards.map((card, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-6 shadow-[0_5px_15px_-5px_rgba(0,0,0,0.05)] border border-gray-100 hover:shadow-[0_10px_25px_-5px_rgba(234,88,12,0.1)] transition-all">
            <div className={`w-12 h-12 rounded-2xl ${card.bg} ${card.bd} border flex items-center justify-center mb-4`}>
              {card.icon}
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{card.title}</p>
            <h3 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mt-1">{card.value}</h3>
          </div>
        ))}
      </div>

      <Table columns={columns} data={expenses} emptyMessage="No expenses recorded yet." renderAction={renderAction} />

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[var(--color-text-dark)]/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-zoom-in border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-orange-50/30">
              <h3 className="font-serif font-bold text-lg text-[var(--color-saffron)]">Record Expenditure</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-700 bg-white rounded-full p-1"><X size={20}/></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1 block mb-1">Event Name (or General)</label>
                  <input required type="text" value={formData.event} onChange={e=>setFormData({...formData, event: e.target.value})} placeholder="e.g. Hanuman Jayanti" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/30 outline-none text-sm font-semibold"/>
                </div>
                <div className="col-span-2">
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1 block mb-1">Category</label>
                  <select value={formData.category} onChange={e=>setFormData({...formData, category: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/30 outline-none text-sm font-semibold text-gray-600">
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1 block mb-1">Amount (₹)</label>
                  <input required type="number" min="0" value={formData.amount} onChange={e=>setFormData({...formData, amount: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/30 outline-none text-sm font-semibold"/>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1 block mb-1">Date</label>
                  <input required type="date" value={formData.date} onChange={e=>setFormData({...formData, date: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/30 outline-none text-sm text-gray-500 font-bold"/>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase ml-1 block mb-1">Description</label>
                <textarea required rows="2" value={formData.description} onChange={e=>setFormData({...formData, description: e.target.value})} placeholder="What was this expense for?" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/30 outline-none text-sm resize-none"></textarea>
              </div>
              
              <button type="submit" className="w-full py-3.5 mt-2 bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-saffron-light)] text-white rounded-xl font-bold shadow-md hover:-translate-y-0.5 transition-all">
                Save Expense Record
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
