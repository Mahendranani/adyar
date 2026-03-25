"use client";
import Image from "next/image";

const members = [
  {
    name: "name",
    designation: "Managing Trustee",
    image: "/images/org-1.png" // Placeholder path
  },
  {
    name: "name",
    designation: "President",
    image: "/images/org-2.png"
  },
  {
    name: "name",
    designation: "Secretary",
    image: "/images/org-3.png"
  },
  {
    name: "name",
    designation: "Treasurer",
    image: "/images/org-4.png"
  },
  {
    name: "name",
    designation: "Trustee",
    image: "/images/org-5.png"
  }
];

export default function OrganizationSection() {
  return (
    <section className="py-15 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[var(--color-saffron)] font-bold tracking-widest uppercase text-sm mb-4 block">Leadership</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-[var(--color-text-dark)] mb-6">Our Organization</h2>
          <div className="w-24 h-1 bg-[var(--color-gold)] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {members.map((member, idx) => (
            <div key={idx} className="group flex flex-col items-center">
              <div className="relative w-48 h-48 md:w-56 md:h-56 mb-6 rounded-2xl overflow-hidden shadow-lg border-2 border-[var(--color-saffron)]/10 group-hover:border-[var(--color-saffron)] transition-colors duration-300">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
                  onError={(e) => {
                    // Fallback to a generic image if the generation hasn't completed or fails
                    e.target.src = "/images/1.jpeg";
                  }}
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-serif font-bold text-[var(--color-text-dark)] mb-1">{member.name}</h3>
                <p className="text-[var(--color-saffron)] font-medium text-sm uppercase tracking-wider">{member.designation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
