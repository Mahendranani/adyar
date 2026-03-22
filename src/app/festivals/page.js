import Image from "next/image";

export const metadata = {
  title: "Festivals & Traditions | Adyar Sri Veeranjaneya Swamy Temple",
  description: "Learn about Hanuman Jayanti and our famous Horakanike Procession.",
};

export default function FestivalsPage() {
  const festivals = [
    {
      title: "Hanuman Jayanti",
      description: "The grandest celebration of the year marking the birth of Lord Hanuman. The temple is adorned with exquisite flower decorations, and continuous bhajans and special poojas are conducted from dawn to dusk.",
      icon: ""
    },
    {
      title: "Horakanike Procession",
      description: "A monumental event where devotees collectively bring offerings from various parts of the region to the temple in a grand procession accompanied by traditional music and dance.",
      icon: ""
    },
    {
      title: "Monthly & Annual Events",
      description: "The temple hosts various religious gatherings, special poojas on auspicious days, and community prayer circles throughout the calendar year.",
      icon: ""
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-20">
      {/* Page Header */}
      <section className="py-24 bg-[var(--color-text-dark)] text-center text-white relative flex flex-col items-center justify-center">
        <div className="absolute inset-0 z-0 opacity-40">
          <Image
            src="/images/9.jpeg"
            alt="Festival Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-text-dark)] to-transparent"></div>
        </div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">Festivals & Celebrations</h1>
          <p className="text-xl text-[var(--color-light-cream)] max-w-3xl mx-auto italic font-serif">
            "Celebrating Devotion, Together."
          </p>
        </div>
      </section>

      {/* Horakanike Highlight Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 flex flex-col lg:flex-row">
          
          <div className="relative lg:w-1/2 h-80 lg:h-auto">
             <Image
              src="/images/1.jpeg"
              alt="Horakanike Tradition"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white hidden lg:block"></div>
          </div>
          
          <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center bg-white relative">
            <div className="absolute top-0 right-0 p-8 text-8xl opacity-5 text-[var(--color-saffron)]">🎉</div>
            <span className="text-[var(--color-saffron)] font-bold tracking-widest uppercase text-sm mb-4">Our Tradition</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-text-dark)] mb-6">The Horakanike Tradition</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              The Horakanike tradition represents collective devotion where devotees offer items to support temple celebrations. 
            </p>
            <p className="text-gray-700 text-lg leading-relaxed border-l-4 border-[var(--color-saffron)] pl-6 italic">
              This beautiful practice highlights the core values of unity and selfless service, ensuring that our festivals remain a community-driven celebration.
            </p>
          </div>
        </div>
      </section>

      {/* Major Events Grid */}
      <section className="py-24 bg-[var(--color-light-cream)] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-text-dark)] mb-4">Major Events</h2>
            <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {festivals.map((fest, idx) => (
              <div key={idx} className="bg-white p-10 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-[var(--color-deep-red)]">
                <div className="w-16 h-16 bg-[var(--color-light-cream)] rounded-full flex items-center justify-center text-3xl mb-6 text-[var(--color-saffron)]">
                  {fest.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-[var(--color-text-dark)] mb-4">{fest.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {fest.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
