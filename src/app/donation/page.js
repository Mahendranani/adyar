"use client";
import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function DonationPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "General Donation",
    amount: "1000",
    customAmount: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAmountClick = (amt) => {
    setFormData({ ...formData, amount: amt, customAmount: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalAmount = formData.customAmount || formData.amount;
    alert(`Initiating secure payment of ₹${finalAmount} for ${formData.category}.`);
  };

  return (
    <div className="flex flex-col min-h-screen pt-20 bg-gray-50">
        <section className="h-64 sm:h-80 bg-gray-200 relative w-full flex items-center justify-center overflow-hidden">
        {/* Simulating a map visual or hero image depending on available setup */}
        <div className="absolute inset-0 bg-[var(--color-saffron)] opacity-90"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-saffron)] via-transparent to-[var(--color-saffron)] opacity-40"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 drop-shadow-md">Support the Temple</h1>
          <p className="text-lg text-white/90">Donations help sustain temple operations, rituals, festivals, and community services. Your generous contribution ensures the continuation of our sacred traditions.</p>
        </div>
        </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-20">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Left Side: Information */}
          <div className="lg:w-2/5 bg-[var(--color-saffron)] p-10 text-white relative flex flex-col overflow-hidden">
            <div className="absolute top-0 right-0 opacity-40 -mr-16 -mt-16">
              <Image src="/images/3.jpeg" alt="Temple Decor" width={400} height={400} className="object-cover rounded-full" />
            </div>
            <div className="relative z-10 flex-grow pt-80">
              <h3 className="text-2xl font-serif font-bold mb-8 text-white drop-shadow-sm">Why Donate?</h3>
              <ul className="space-y-6">
                <li className="flex items-start">
                  <span className="text-white mt-1 mr-4">✓</span>
                  <p className="text-white/90"><strong className="text-white">General Donation:</strong> Supports daily poojas, maintenance, and temple staff welfare.</p>
                </li>
                <li className="flex items-start">
                  <span className="text-white mt-1 mr-4">✓</span>
                  <p className="text-white/90"><strong className="text-white">Festival Sponsorship:</strong> Funds grand celebrations like Hanuman Jayanti and Horakanike.</p>
                </li>
                <li className="flex items-start">
                  <span className="text-white mt-1 mr-4">✓</span>
                  <p className="text-white/90"><strong className="text-white">Annadanam:</strong> Contributes to feeding thousands of devotees visiting the temple.</p>
                </li>
              </ul>
            </div>
            
            <div className="relative z-10 mt-12 pt-8 border-t border-white/10 flex items-center gap-4">
              <span className="text-2xl"></span>
              <div>
                <p className="font-semibold text-[var(--color-gold)]">100% Secure Transaction</p>
                <p className="text-xs text-white/60">Your payment information is encrypted and safe.</p>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:w-3/5 p-10 md:p-14">
            <h2 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-8 border-b pb-4">Donation Details</h2>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Select Category *</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {["General Donation", "Festival Sponsorship", "Annadanam"].map((cat) => (
                    <label key={cat} className={`border rounded-lg p-4 cursor-pointer text-center transition-all ${
                      formData.category === cat ? "border-[var(--color-saffron)] bg-[var(--color-saffron)]/5 ring-1 ring-[var(--color-saffron)]" : "border-gray-200 hover:border-gray-300"
                    }`}>
                      <input type="radio" name="category" value={cat} checked={formData.category === cat} onChange={handleChange} className="sr-only" />
                      <span className={`font-medium text-sm ${formData.category === cat ? "text-[var(--color-saffron)]" : "text-gray-700"}`}>
                        {cat}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Amount Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Donation Amount (₹) *</label>
                <div className="flex flex-wrap gap-4 mb-4">
                  {["500", "1000", "5000", "10000"].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handleAmountClick(amt)}
                      className={`px-6 py-2 rounded-full border text-sm font-medium transition-colors ${
                        formData.amount === amt && !formData.customAmount
                          ? "bg-[var(--color-saffron)] text-white border-[var(--color-saffron)]"
                          : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium pt-1">₹</span>
                  <input
                    type="number"
                    name="customAmount"
                    placeholder="Enter custom amount"
                    value={formData.customAmount}
                    onChange={(e) => setFormData({ ...formData, customAmount: e.target.value, amount: "" })}
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none"
                    min="1"
                  />
                </div>
              </div>

              {/* Personal Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                  <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none" placeholder="+91" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address (Optional)</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none" placeholder="For tax receipt" />
              </div>

              <div className="pt-6">
                <Button type="submit" variant="primary" className="w-full py-4 text-lg shadow-xl flex items-center justify-center gap-3">
                  Donate Securely
                  <span>➔</span>
                </Button>
              </div>
            </form>

          </div>
        </div>
      </section>
    </div>
  );
}
