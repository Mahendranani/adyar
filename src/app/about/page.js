import Image from "next/image";
import OrganizationSection from "@/components/OrganizationSection";

export const metadata = {
  title: "About Us | Adyar Sri Veeranjaneya Swamy Temple",
  description: "Learn about the history, spiritual importance, and traditions of the temple.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen pt-20">
      {/* Page Header */}
      <section className="relative py-24 bg-[var(--color-saffron)] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/4.jpeg"
            alt="Temple Architecture"
            fill
            className="object-cover opacity-20 mix-blend-overlay"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-saffron)] via-transparent to-[var(--color-saffron)] opacity-60"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="text-white/80 tracking-[0.2em] text-sm font-bold uppercase mb-4 block">Our Heritage</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 drop-shadow-md">About the Temple</h1>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-text-dark)] mb-6">Overview</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Adyar Sri Veeranjaneya Swamy Temple is a well-established religious institution committed to preserving spiritual values, cultural practices, and community engagement.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Situated in the serene surroundings of Adyar, near Mangaluru, the temple stands as a beacon of hope and devotion, drawing thousands of devotees who seek the blessings of the Lord.
            </p>
          </div>
          <div className="relative h-[400px] rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="/images/2.jpeg"
              alt="Temple Devotion"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 border-8 border-[var(--color-saffron)]/20 z-10 m-4 rounded"></div>
          </div>
        </div>
      </section>

      {/* Spiritual Importance & Tradition */}
      <section className="py-20 bg-[var(--color-light-cream)] border-y border-[var(--color-saffron)]/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-3xl mb-6 inline-block"></span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-text-dark)] mb-8">Spiritual Importance</h2>
          <p className="text-xl md:text-2xl text-[var(--color-deep-red)] font-serif italic leading-relaxed mb-16 max-w-3xl mx-auto">
            "Lord Veeranjaneya represents strength, devotion, discipline, and protection."
          </p>

          <div className="bg-white p-10 md:p-16 rounded-xl shadow-lg border-t-4 border-[var(--color-gold)] text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-saffron)]/5 rounded-bl-full -z-0"></div>
            <h3 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-4 relative z-10">Our Horakanike Tradition</h3>
            <p className="text-gray-700 leading-relaxed mb-4 relative z-10">
              The temple is widely recognized for its Horakanike offering tradition, where devotees contribute items for temple festivals. This beautiful practice symbolizes collective devotion and the immense power of community unity.
            </p>
            <p className="text-gray-700 leading-relaxed relative z-10">
              Through these offerings, the temple continues to feed thousands of visiting devotees during grand festivals, sustaining the core values of Anna Daanam (the offering of food) and selfless service.
            </p>
          </div>
        </div>
      </section>

      <OrganizationSection />
    </div>
  );
}
