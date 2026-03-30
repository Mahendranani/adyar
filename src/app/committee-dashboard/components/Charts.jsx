"use client";
import { useMemo, useState, useEffect } from "react";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as PieTooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as BarTooltip
} from 'recharts';

export default function Charts({ donations, expenses }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Compute Event-Wise Expenditure
  const eventExpenses = useMemo(() => {
    if (!expenses) return [];
    const grouped = expenses.reduce((acc, curr) => {
      const cat = curr.category || 'Others';
      acc[cat] = (acc[cat] || 0) + Number(curr.amount || 0);
      return acc;
    }, {});
    
    return Object.keys(grouped).map(key => ({
      name: key,
      value: grouped[key]
    })).sort((a,b) => b.value - a.value); // Sort descending
  }, [expenses]);

  const totalExpense = useMemo(() => 
    eventExpenses.reduce((acc, curr) => acc + curr.value, 0)
  , [eventExpenses]);

  const COLORS = ['#ea580c', '#f97316', '#fb923c', '#fdba74', '#fed7aa', '#ffedd5'];

  // Compute Monthly Donations
  const monthlyData = useMemo(() => {
    if (!donations) return [];
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    
    const yearly = new Array(12).fill(0).map((_, i) => ({ name: months[i], amount: 0 }));
    
    donations.forEach(d => {
      const dateStr = d.date || d.createdAt;
      if (dateStr) {
        const m = new Date(dateStr).getMonth();
        yearly[m].amount += Number(d.amount || 0);
      }
    });
    
    return yearly;
  }, [donations]);

  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-100 shadow-xl rounded-xl">
          <p className="font-bold text-gray-700 text-sm">{payload[0].name}</p>
          <p className="font-semibold text-[var(--color-saffron)] text-lg font-inter">₹{payload[0].value.toLocaleString('en-IN')}</p>
        </div>
      );
    }
    return null;
  };

  const CustomBarTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-[var(--color-saffron)]/30 shadow-xl rounded-xl">
          <p className="font-bold text-gray-500 text-[10px] uppercase mb-1 tracking-tighter">{payload[0].payload.name}</p>
          <p className="font-bold text-[var(--color-text-dark)] text-xl font-inter">₹{payload[0].value.toLocaleString('en-IN')}</p>
        </div>
      );
    }
    return null;
  };

  const renderCustomLegend = (props) => {
    const { payload } = props;
    return (
      <ul className="flex flex-col gap-2 mt-4 ml-4">
        {payload.map((entry, index) => (
          <li key={`item-${index}`} className="flex items-center justify-between gap-8">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-xs font-semibold text-gray-600">{entry.value}</span>
            </div>
            <span className="text-[11px] font-bold text-gray-400 font-inter">₹{entry.payload.value.toLocaleString('en-IN')}</span>
          </li>
        ))}
      </ul>
    );
  };

  if(!mounted) return <div className="h-80 w-full animate-pulse bg-gray-100 rounded-3xl" />;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full mt-8">
      
      {/* Donut Chart */}
      <div className="bg-white p-6 rounded-3xl shadow-[0_5px_15px_-5px_rgba(0,0,0,0.05)] border border-gray-100 h-[420px] flex flex-col">
        <div className="w-full flex justify-between items-center mb-6">
          <h3 className="text-lg font-serif font-bold text-[var(--color-text-dark)]">Event-wise Expenditure</h3>
          <span className="text-[10px] bg-orange-50 text-[var(--color-saffron)] font-black px-3 py-1 rounded-full border border-orange-100 uppercase tracking-widest">All Time</span>
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center relative">
          {eventExpenses.length > 0 ? (
            <div className="w-full h-full flex items-center justify-center relative">
               <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
                 <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Total</span>
                 <span className="text-xl font-inter font-black text-[var(--color-text-dark)]">₹{totalExpense.toLocaleString('en-IN')}</span>
               </div>
               <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <PieChart>
                  <Pie
                    data={eventExpenses}
                    cx="50%"
                    cy="50%"
                    innerRadius={75}
                    outerRadius={105}
                    paddingAngle={4}
                    dataKey="value"
                    label={false}
                    stroke="none"
                  >
                    {eventExpenses.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="hover:opacity-80 transition-opacity cursor-pointer" />
                    ))}
                  </Pie>
                  <PieTooltip content={<CustomPieTooltip />} />
                  <Legend 
                    content={renderCustomLegend}
                    verticalAlign="middle" 
                    align="right" 
                    layout="vertical"
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400 font-medium">No expenses recorded yet.</div>
          )}
        </div>
      </div>

      {/* Bar Chart */}
      <div className="bg-white p-6 rounded-3xl shadow-[0_5px_15px_-5px_rgba(0,0,0,0.05)] border border-gray-100 h-[420px] flex flex-col">
        <div className="w-full flex justify-between items-center mb-6">
          <h3 className="text-lg font-serif font-bold text-[var(--color-text-dark)]">Monthly Donations</h3>
          <span className="text-[10px] bg-green-50 text-green-600 font-black px-3 py-1 rounded-full border border-green-100 uppercase tracking-widest">This Year</span>
        </div>

        <div className="flex-1">
          {donations?.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <BarChart
                data={monthlyData}
                margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 11, fontWeight: 700}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 10, fontWeight: 700}} 
                       tickFormatter={(value) => `₹${value >= 1000 ? (value/1000)+'K' : value}`} />
                <BarTooltip content={<CustomBarTooltip />} cursor={{fill: 'rgba(234, 88, 12, 0.03)'}} />
                <Bar 
                  dataKey="amount" 
                  fill="#ea580c" 
                  radius={[4, 4, 0, 0]} 
                  barSize={28} 
                  className="hover:fill-[#f97316] transition-colors cursor-pointer"
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400 font-medium">No donations recorded yet.</div>
          )}
        </div>
      </div>

    </div>
  );
}
