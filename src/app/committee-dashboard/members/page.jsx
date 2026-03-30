"use client";
import { useEffect, useState } from "react";
import Table from "../components/Table";
import { getCollection, addItem, deleteItem } from "../lib/db";
import { Plus, Trash2, ShieldCheck, UserCog, User, Users, X } from "lucide-react";

export default function MembersPage() {
  const [members, setMembers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "", role: "Member", responsibility: "", contact: ""
  });

  useEffect(() => {
    setMembers(getCollection("committeeMembers"));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = addItem("committeeMembers", formData);
    setMembers([newItem, ...members]);
    setIsModalOpen(false);
    setFormData({ name: "", role: "Member", responsibility: "", contact: "" });
  };

  const handleDelete = (id) => {
    if (confirm("Remove this member?")) {
      deleteItem("committeeMembers", id);
      setMembers(members.filter(s => s.id !== id));
    }
  };

  const roles = ["President", "Managing Trustee", "Secretary", "Treasurer", "Trustee", "Member"];

  const cards = [
    { title: "Total Members", value: members.length, icon: <Users className="text-[var(--color-saffron)]"/>, bg: "bg-orange-50", bd: "border-orange-100" },
    { title: "Trustees", value: members.filter(m => m.role.includes("Trustee")).length, icon: <ShieldCheck className="text-amber-500"/>, bg: "bg-amber-50", bd: "border-amber-100" },
    { title: "Key Executive", value: members.filter(m => ["President", "Secretary", "Treasurer"].includes(m.role)).length, icon: <UserCog className="text-rose-500"/>, bg: "bg-rose-50", bd: "border-rose-100" },
  ];

  const columns = [
    { header: "Member Name", render: (row) => <span className="font-bold text-[var(--color-text-dark)]">{row.name}</span> },
    { header: "Role", render: (row) => (
      <span className="bg-gray-100 text-gray-700 font-bold px-3 py-1 rounded-lg text-xs border border-gray-200 flex items-center gap-1.5 w-max">
        <User size={14} className="text-[var(--color-saffron)]"/>
        {row.role}
      </span>
    )},
    { header: "Responsibility", accessor: "responsibility" },
    { header: "Contact", render: (row) => <span className="text-[var(--color-saffron)] font-bold">{row.contact}</span> }
  ];

  const renderAction = (row) => (
    <button onClick={() => handleDelete(row.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
      <Trash2 size={16} />
    </button>
  );

  return (
    <div className="p-8 md:p-12 w-full max-w-7xl mx-auto space-y-8 min-h-full relative">
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-[0_5px_15px_-5px_rgba(0,0,0,0.05)] border border-gray-100">
        <h2 className="text-lg font-serif font-bold text-[var(--color-text-dark)]">Committee Administration</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-saffron-light)] text-white font-bold text-sm shadow-[0_5px_15px_-5px_rgba(234,88,12,0.4)] flex items-center gap-2 hover:-translate-y-0.5 transition-all"
        >
          <Plus size={18}/>
          Add New Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full lg:w-3/4">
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

      <Table columns={columns} data={members} emptyMessage="No members found." renderAction={renderAction} />

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[var(--color-text-dark)]/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-zoom-in border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-orange-50/30">
              <h3 className="font-serif font-bold text-lg text-[var(--color-saffron)]">Add Committee Member</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-700 bg-white rounded-full p-1"><X size={20}/></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase ml-1 block mb-1">Member Name</label>
                <input required type="text" value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/30 outline-none text-sm font-semibold"/>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1 block mb-1">Role</label>
                  <select value={formData.role} onChange={e=>setFormData({...formData, role: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/30 outline-none text-sm font-semibold text-gray-600">
                    {roles.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase ml-1 block mb-1">Contact</label>
                  <input required type="text" value={formData.contact} onChange={e=>setFormData({...formData, contact: e.target.value})} placeholder="+91" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/30 outline-none text-sm font-semibold"/>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase ml-1 block mb-1">Responsibility</label>
                <input required type="text" value={formData.responsibility} onChange={e=>setFormData({...formData, responsibility: e.target.value})} placeholder="e.g. Festival Planning" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-saffron)]/30 outline-none text-sm font-semibold"/>
              </div>
              
              <button type="submit" className="w-full py-3.5 mt-2 bg-gradient-to-r from-[var(--color-saffron)] to-[var(--color-saffron-light)] text-white rounded-xl font-bold shadow-md hover:-translate-y-0.5 transition-all">
                Save Member Record
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
