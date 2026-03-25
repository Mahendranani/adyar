import Image from "next/image";

export default function FestivalsSection({ id = "festivals" }) {
  return (
    <section id={id} className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full scroll-mt-20">
      <div className="text-center mb-16">
        <span className="text-[var(--color-saffron)] font-bold tracking-widest uppercase text-sm mb-4 block">Our Traditions</span>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-[var(--color-text-dark)] mb-6">Festivals & Celebrations</h2>
        <div className="w-24 h-1 bg-[var(--color-saffron)] mx-auto"></div>
      </div>

      <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 flex flex-row mb-24 min-h-[300px]">
        <div className="relative w-2/5 h-auto min-h-[250px]">
          <Image src="/images/1.jpeg" alt="Horakanike Tradition" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-white"></div>
        </div>
        <div className="w-3/5 p-6 md:p-16 flex flex-col justify-center bg-white relative">
          <h3 className="text-xl md:text-2xl font-bold text-[var(--color-text-dark)] mb-3 md:mb-4">The Horakanike Tradition</h3>
          <p className="text-gray-700 text-sm md:text-lg leading-relaxed">
            The Horakanike tradition represents collective devotion where devotees offer items to support temple celebrations. This beautiful practice highlights the core values of unity and selfless service.
          </p>
        </div>
      </div>

      {/* Major Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          {
            title: "Hanuman Jayanti",
            description: "The grandest celebration marking the birth of Lord Hanuman with flower decorations, bhajans, and special poojas.",
            image: "/images/3.jpeg"
          },
          {
            title: "Horakanike Procession",
            description: "A monumental event where devotees bring offerings in a grand procession with traditional music.",
            image: "/images/1.jpeg"
          },
          {
            title: "Special Events",
            description: "Monthly religious gatherings and auspicious celebrations bringing the community together.",
            image: "/images/5.jpeg"
          }
        ].map((fest, idx) => (
          <div key={idx} className="bg-white overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-[var(--color-saffron)] group">
            <div className="relative h-48 w-full overflow-hidden">
              <Image 
                src={fest.image} 
                alt={fest.title} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-500" 
              />
            </div>
            <div className="p-8 text-center">
              <h3 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-4">{fest.title}</h3>
              <p className="text-gray-600 leading-relaxed">{fest.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
