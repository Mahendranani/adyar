import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-gray-700 pt-16 pb-8 border-t-8 border-[var(--color-saffron)] shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          
          {/* About */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <div className="flex items-center space-x-3 text-[var(--color-saffron)]">
              <span className="text-3xl">ॐ</span>
              <span className="text-xl font-serif font-bold uppercase tracking-widest text-[var(--color-text-dark)]">Veeranjaneya</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              Adyar Sri Veeranjaneya Swamy Temple is a well-established religious institution committed to preserving spiritual values, cultural practices, and community engagement.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-serif font-semibold text-[var(--color-saffron)] uppercase tracking-wider">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <Link href="/about" className="hover:text-[var(--color-saffron)] transition-colors">About Us</Link>
              <Link href="/poojas" className="hover:text-[var(--color-saffron)] transition-colors">Poojas & Sevas</Link>
              <Link href="/festivals" className="hover:text-[var(--color-saffron)] transition-colors">Festivals</Link>
              <Link href="/gallery" className="hover:text-[var(--color-saffron)] transition-colors">Gallery</Link>
              <Link href="/donation" className="hover:text-[var(--color-saffron)] transition-colors">Donation</Link>
              <Link href="/contact" className="hover:text-[var(--color-saffron)] transition-colors">Contact</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-lg font-serif font-semibold text-[var(--color-saffron)] uppercase tracking-wider">Contact Us</h3>
            <div className="text-sm space-y-2">
              <p>Adyar, Mangaluru,<br/>Karnataka – 575007</p>
              <p className="pt-2 text-[var(--color-saffron)] font-medium">Timings</p>
              <p>Morning: 6:00 AM – 12:00 PM</p>
              <p>Evening: 5:00 PM – 8:30 PM</p>
              <div className="pt-2">
                <p>Phone: +91 XXXXX XXXXX</p>
                <p>Email: info@veeranjaneyatemple.org</p>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 text-center text-xs">
          <p>&copy; {currentYear} Adyar Sri Veeranjaneya Swamy Temple. All Rights Reserved.</p>
        </div>
        <div className="mt-4 text-center text-md">
          <p>Designed and Developed by <a href="https://brandandbrandz.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-saffron)] transition-colors">Brand & Brandz</a></p>
        </div>
      </div>
    </footer>
  );
}
