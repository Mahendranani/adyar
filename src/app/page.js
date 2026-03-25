import Image from "next/image";
import Button from "@/components/ui/Button";
import AboutSection from "@/components/AboutSection";
import FestivalsSection from "@/components/FestivalsSection";
import OrganizationSection from "@/components/OrganizationSection";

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
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/50 mix-blend-multiply"></div>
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
            <Button href="/donation" variant="outline" className="bg-black/20 backdrop-blur-sm border-white hover:bg-transparent text-white hover:text-[var(--color-text-dark)] hover:border-white">
              Make a Donation
            </Button>
          </div>
        </div>
        
        {/* Decorative divider at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[var(--color-light-cream)] to-transparent z-10"></div>
      </section>

      {/* Intro Section - based on the provided template layout */}
      {/* <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
          <div>
            <span className="text-[var(--color-saffron)] uppercase text-sm font-bold mb-4 block">Welcome</span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-[var(--color-text-dark)] leading-tight">
              Experience the Divine Presence
            </h2>
          </div>
          <div className="md:border-l-2 md:border-[var(--color-saffron)]/20 md:pl-12">
            <p className="text-lg text-gray-700 leading-relaxed">
              Situated in Adyar, near Mangaluru, the temple stands as a respected place of worship known for its disciplined rituals, spiritual atmosphere, and strong community participation.
            </p>
          </div>
        </div>
      </section> */}

      {/* Highlights Cards Section */}
      {/* <section className="py-16 bg-white relative border-t border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10"> */}
          
          {/* Desktop Grid Layout (Hidden on Mobile) */}
          {/* <div className="hidden md:grid md:grid-cols-3 gap-8 md:-mt-32">
            {[
              { title: "Daily Poojas", img: "/images/1.jpeg", border: "border-[var(--color-saffron)]", desc: "Daily poojas and sevas conducted as per tradition, maintaining the spiritual sanctity and divine discipline of the temple." },
              { title: "Special Events", img: "/images/5.jpeg", border: "border-[var(--color-deep-red)]", desc: "Special religious events and magnificent festival celebrations bringing communities together in devotion." },
              { title: "Get Involved", img: "/images/9.jpeg", border: "border-[var(--color-gold)]", desc: "Meaningful opportunities for devotees to participate through sacred offerings, volunteer work, and donations." }
            ].map((card, idx) => (
              <div key={idx} className={`bg-white p-10 shadow-xl border-t-4 ${card.border} text-center group hover:-translate-y-2 transition-transform duration-300`}>
                <div className="flex justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                  <Image src={card.img} alt={card.title} width={400} height={250} className="object-cover rounded-xl shadow-md w-full h-48" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4 text-[var(--color-text-dark)]">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div> */}

          {/* Mobile Moving Marquee Layout (Hidden on Desktop) */}
          {/* <div className="md:hidden relative -mt-10 overflow-hidden">
            <div className="animate-marquee flex gap-4 py-8">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex gap-4">
                  {[
                    { title: "Daily Poojas", img: "/images/1.jpeg", border: "border-[var(--color-saffron)]", desc: "Daily poojas and sevas conducted as per tradition, maintaining spiritual sanctity." },
                    { title: "Special Events", img: "/images/5.jpeg", border: "border-[var(--color-deep-red)]", desc: "Special religious events and festival celebrations bringing communities together." },
                    { title: "Get Involved", img: "/images/9.jpeg", border: "border-[var(--color-gold)]", desc: "Meaningful opportunities for devotees to participate through sacred offerings." }
                  ].map((card, idx) => (
                    <div key={idx} className={`w-[300px] flex-shrink-0 bg-white p-6 shadow-xl border-t-4 ${card.border} text-center flex flex-col items-center rounded-xl`}>
                      <div className="relative w-full h-40 mb-4 overflow-hidden rounded-lg">
                        <Image src={card.img} alt={card.title} fill className="object-cover" />
                      </div>
                      <h3 className="text-xl font-serif font-bold mb-2 text-[var(--color-text-dark)]">{card.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{card.desc}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div> */}

        {/* </div>
      </section> */}

      <AboutSection />
      <OrganizationSection />
      <FestivalsSection />
    </div>
  );
}
