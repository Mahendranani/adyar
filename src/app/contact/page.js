"use client";
import { useState } from "react";
import Button from "@/components/ui/Button";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully! We will get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="flex flex-col min-h-screen pt-20">
      
      {/* Map Placeholder or Visual Banner */}
      <section className="h-64 sm:h-80 bg-gray-200 relative w-full flex items-center justify-center overflow-hidden">
        {/* Simulating a map visual or hero image depending on available setup */}
        <div className="absolute inset-0 bg-[var(--color-saffron)] opacity-90"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-saffron)] via-transparent to-[var(--color-saffron)] opacity-40"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 drop-shadow-md">Contact Us</h1>
          <p className="text-lg text-white/90">We welcome your queries and suggestions.</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full -mt-16">
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-gray-100 relative z-20">
          
          {/* Left Side: Contact Info */}
          <div className="lg:w-1/3 bg-[var(--color-light-cream)] p-10 md:p-14 border-r border-[var(--color-saffron)]/10">
            <h2 className="text-3xl font-serif font-bold text-[var(--color-text-dark)] mb-10">Get in Touch</h2>
            
            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="text-2xl text-[var(--color-saffron)] mt-1"></div>
                <div>
                  <h3 className="font-bold text-[var(--color-text-dark)] mb-1 uppercase tracking-wider text-sm">Address</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Adyar Sri Veeranjaneya Swamy Temple<br/>
                    Adyar, Mangaluru,<br/>
                    Karnataka – 575007
                  </p>
                </div>
              </div>

              {/* Timings */}
              <div className="flex items-start space-x-4">
                <div className="text-2xl text-[var(--color-saffron)] mt-1"></div>
                <div>
                  <h3 className="font-bold text-[var(--color-text-dark)] mb-1 uppercase tracking-wider text-sm">Temple Timings</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Morning: 6:00 AM – 12:00 PM<br/>
                    Evening: 5:00 PM – 8:30 PM
                  </p>
                </div>
              </div>

              {/* Contact */}
              <div className="flex items-start space-x-4">
                <div className="text-2xl text-[var(--color-saffron)] mt-1"></div>
                <div>
                  <h3 className="font-bold text-[var(--color-text-dark)] mb-1 uppercase tracking-wider text-sm">Contact Details</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Phone: +91 XXXXX XXXXX<br/>
                    Email: info@veeranjaneyatemple.org
                  </p>
                </div>
              </div>
            </div>

            {/* Social or extra decor */}
            <div className="mt-16 pt-8 border-t border-gray-200">
              <p className="text-sm italic text-gray-500 font-serif">"Om Sri Hanumate Namaha"</p>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:w-2/3 p-10 md:p-14 bg-white">
            <h2 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-8">Send Us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Name *</label>
                  <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-saffron)] focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-saffron)] focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <input type="text" name="subject" value={formData.subject} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-saffron)] focus:border-transparent outline-none transition-all" placeholder="How can we help you?" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                <textarea name="message" required value={formData.message} onChange={handleChange} rows="5" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-[var(--color-saffron)] focus:border-transparent outline-none transition-all resize-none" placeholder="Write your message here..."></textarea>
              </div>

              <div className="pt-4">
                <Button type="submit" variant="primary" className="px-8 py-3 text-base shadow-lg">
                  Send Message
                </Button>
              </div>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}
