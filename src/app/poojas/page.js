"use client";
import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function PoojasPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    seva: "",
    gotra: "",
    nakshatra: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder for actual form submission
    alert("Seva booking request submitted successfully! We will contact you shortly.");
  };

  const dailySevas = [
    "Archana",
    "Alankara Pooja",
    "Hanuman Chalisa Recitation"
  ];

  const specialSevas = [
    "Abhisheka",
    "Sankashta Harana Pooja",
    "Festival Sevas"
  ];

  return (
    <div className="flex flex-col min-h-screen pt-20">
      {/* Page Header */}
      <section className="py-20 bg-[var(--color-saffron)] text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-saffron)]/40 to-[var(--color-deep-red)]/20 mix-blend-overlay"></div>
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 drop-shadow-md">Poojas & Sevas</h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Participate in the divine rituals and seek the blessings of Lord Veeranjaneya.
          </p>
        </div>
      </section>

      {/* Sevas List */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Daily Sevas */}
          <div className="bg-white p-8 shadow-lg border-l-4 border-[var(--color-saffron)] rounded-r-lg">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 rounded-full overflow-hidden shadow-sm relative shrink-0 border-2 border-[var(--color-saffron)]/20">
                <Image src="/images/7.jpeg" alt="Daily Sevas Icon" fill className="object-cover" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-[var(--color-text-dark)]">Daily Sevas</h2>
            </div>
            <ul className="space-y-4">
              {dailySevas.map((seva, index) => (
                <li key={index} className="flex items-center space-x-3 text-gray-700 text-lg border-b border-gray-100 pb-2">
                  <span className="text-[var(--color-gold)]">✦</span>
                  <span>{seva}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Special Sevas */}
          <div className="bg-white p-8 shadow-lg border-l-4 border-[var(--color-deep-red)] rounded-r-lg">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 rounded-full overflow-hidden shadow-sm relative shrink-0 border-2 border-[var(--color-deep-red)]/10">
                <Image src="/images/8.jpeg" alt="Special Sevas Icon" fill className="object-cover" />
              </div>
              <h2 className="text-3xl font-serif font-bold text-[var(--color-text-dark)]">Special Sevas</h2>
            </div>
            <ul className="space-y-4">
              {specialSevas.map((seva, index) => (
                <li key={index} className="flex items-center space-x-3 text-gray-700 text-lg border-b border-gray-100 pb-2">
                  <span className="text-[var(--color-gold)]">✦</span>
                  <span>{seva}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* Booking Form Section */}
      <section id="book-seva" className="py-20 bg-gray-50 border-t border-gray-100 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-5">
            
            {/* Form Left Side - Decorative */}
            <div className="md:col-span-2 bg-[var(--color-saffron)] p-10 text-white flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-20 text-9xl -mr-8 -mt-8">🕉️</div>
              <h3 className="text-3xl font-serif font-bold mb-4 z-10 drop-shadow-sm">Book Your Seva Online</h3>
              <p className="text-white/90 leading-relaxed mb-8 z-10">
                Participate in temple rituals conveniently by booking your offering online. Fill in your details and select your desired seva.
              </p>
              <div className="mt-auto z-10">
                <p className="text-sm text-white/70 mb-1">Need help?</p>
                <p className="font-semibold text-lg">+91 XXXXX XXXXX</p>
              </div>
            </div>

            {/* Form Right Side */}
            <div className="md:col-span-3 p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" placeholder="+91" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Gotra (Optional)</label>
                    <input type="text" name="gotra" value={formData.gotra} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" placeholder="E.g. Kashyapa" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nakshatra (Optional)</label>
                    <input type="text" name="nakshatra" value={formData.nakshatra} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" placeholder="E.g. Ashwini" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Seva *</label>
                    <select name="seva" required value={formData.seva} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none bg-white min-h-[44px]">
                      <option value="" disabled>Select a Seva</option>
                      <optgroup label="Daily Sevas">
                        {dailySevas.map(seva => <option key={seva} value={seva}>{seva}</option>)}
                      </optgroup>
                      <optgroup label="Special Sevas">
                        {specialSevas.map(seva => <option key={seva} value={seva}>{seva}</option>)}
                      </optgroup>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date *</label>
                    <input type="date" name="date" required value={formData.date} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[var(--color-saffron)] focus:border-[var(--color-saffron)] outline-none min-h-[44px]" />
                  </div>
                </div>

                <div className="pt-4">
                  <Button type="submit" variant="primary" className="w-full py-4 text-base shadow-lg">
                    Proceed to Book Seva
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
