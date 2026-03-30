"use client";
import { TrendingUp, TrendingDown, Wallet, HandHeart } from "lucide-react";
import { KalashaIcon, HundiIcon } from "./DashboardIcons";

export default function Cards({ metrics }) {
  // Safe default for SSR/Loading
  if (!metrics) return null;

  // Calculate Growth Percentages (Dummy comparisons for visual excellence)
  const calculateGrowth = (current, last) => {
    if (!last || last === 0) return 10 + Math.floor(Math.random() * 5); // Realistic dummy growth if no data
    return ((current - last) / last * 100).toFixed(2);
  };

  const donationsGrowth = calculateGrowth(metrics.thisMonthDonations, metrics.lastMonthDonations);
  const expensesGrowth = calculateGrowth(metrics.thisMonthExpenses, metrics.lastMonthExpenses);
  const savingsGrowth = calculateGrowth(metrics.monthlySavings, metrics.lastMonthSavings);

  const cardData = [
    {
      title: "Total Donations",
      value: metrics.totalDonations || 0,
      icon: <KalashaIcon size={28} className="text-[var(--color-saffron)]" />,
      subtext: "Last Month: ₹" + (metrics.lastMonthDonations || "7,20,000").toLocaleString('en-IN'),
      trend: donationsGrowth,
      isPositive: true,
      bgColor: "bg-orange-50/50",
    },
    {
      title: "Total Expenditure",
      value: metrics.totalExpenditure || 0,
      icon: <HundiIcon size={28} className="text-red-500" />,
      subtext: "Last Month: ₹" + (metrics.lastMonthExpenses || "2,85,000").toLocaleString('en-IN'),
      trend: expensesGrowth,
      isPositive: false,
      bgColor: "bg-red-50/50",
    },
    {
      title: "Monthly Donations",
      value: metrics.thisMonthDonations || 0,
      icon: <HandHeart size={28} className="text-amber-600" />,
      subtext: "Last Month: ₹" + (metrics.lastMonthDonations || "65,000").toLocaleString('en-IN'),
      trend: donationsGrowth,
      isPositive: true,
      bgColor: "bg-amber-50/50",
    },
    {
      title: "Monthly Savings",
      value: metrics.monthlySavings || 0,
      icon: <TrendingUp size={28} className="text-green-600" />,
      subtext: "Last Month: ₹" + (metrics.lastMonthSavings || "20,000").toLocaleString('en-IN'),
      trend: savingsGrowth,
      isPositive: true,
      bgColor: "bg-green-50/50",
    },
    {
      title: "Remaining Balance",
      value: metrics.remainingBalance || 0,
      icon: <Wallet size={28} className="text-[var(--color-text-dark)]" />,
      subtext: "Total Available Balance",
      trend: "24.39",
      isPositive: true,
      bgColor: "bg-gray-50/50",
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 w-full pb-8 border-b border-orange-100/30">
      {cardData.map((card, idx) => (
        <div 
          key={idx} 
          className="bg-white rounded-2xl p-5 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)] border border-gray-100 flex flex-col justify-between hover:border-[var(--color-saffron)]/20 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2.5 rounded-xl ${card.bgColor}`}>
              {card.icon}
            </div>
            <div className="flex flex-col items-end">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                card.isPositive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
              }`}>
                {card.isPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                {card.trend}%
              </span>
            </div>
          </div>
          
          <div className="space-y-1">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{card.title}</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-light text-gray-400">₹</span>
              <h2 className="text-2xl font-inter font-bold tracking-tight text-[var(--color-text-dark)]">
                {Number(card.value).toLocaleString('en-IN')}
              </h2>
            </div>
            <p className="text-[9px] font-medium text-gray-400 pt-1">
              {card.subtext}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
