import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/1.jpeg"
            alt="Temple Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 mix-blend-multiply"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6 drop-shadow-lg">
            Adyar Sri Veeranjaneya Swamy Temple
          </h1>
          <p className="text-lg md:text-2xl text-[var(--color-light-cream)] mb-12 font-medium tracking-wide drop-shadow-md max-w-3xl mx-auto">
            A Sacred Center of Devotion, Strength, and Spiritual Harmony
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Button href="/poojas" variant="primary">
              Book Seva
            </Button>
            <Button href="/donation" variant="gold">
              Make a Donation
            </Button>
            <Button href="/about" variant="outline" className="bg-black/20 backdrop-blur-sm border-white text-white hover:bg-white hover:text-[var(--color-text-dark)] hover:border-white">
              Plan Your Visit
            </Button>
          </div>
        </div>
        
        {/* Decorative divider at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[var(--color-light-cream)] to-transparent z-10"></div>
      </section>

      {/* Intro Section - based on the provided template layout */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
          <div>
            <span className="text-[var(--color-saffron)] uppercase tracking-[0.2em] text-sm font-bold mb-4 block">Welcome</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--color-text-dark)] leading-tight">
              Experience the Divine Presence
            </h2>
          </div>
          <div className="md:border-l-2 md:border-[var(--color-saffron)]/20 md:pl-12">
            <p className="text-lg text-gray-700 leading-relaxed">
              Situated in Adyar, near Mangaluru, the temple stands as a respected place of worship known for its disciplined rituals, spiritual atmosphere, and strong community participation.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights Cards Section */}
      <section className="py-16 bg-[var(--color-text-dark)] px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:-mt-32">
            {/* Card 1 */}
            <div className="bg-white p-10 shadow-xl border-t-4 border-[var(--color-saffron)] text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="flex justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                <Image src="/images/1.jpeg" alt="Daily Poojas" width={400} height={250} className="object-cover rounded-xl shadow-md w-full h-48" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4 text-[var(--color-text-dark)]">Daily Poojas</h3>
              <p className="text-gray-600 leading-relaxed">
                Daily poojas and sevas conducted as per tradition, maintaining the spiritual sanctity and divine discipline of the temple.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-10 shadow-xl border-t-4 border-[var(--color-deep-red)] text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="flex justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                <Image src="/images/5.jpeg" alt="Special Events" width={400} height={250} className="object-cover rounded-xl shadow-md w-full h-48" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4 text-[var(--color-text-dark)]">Special Events</h3>
              <p className="text-gray-600 leading-relaxed">
                Special religious events and magnificent festival celebrations bringing communities together in devotion.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-10 shadow-xl border-t-4 border-[var(--color-gold)] text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="flex justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                <Image src="/images/9.jpeg" alt="Get Involved" width={400} height={250} className="object-cover rounded-xl shadow-md w-full h-48" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4 text-[var(--color-text-dark)]">Get Involved</h3>
              <p className="text-gray-600 leading-relaxed">
                Meaningful opportunities for devotees to participate through sacred offerings, volunteer work, and donations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
