"use client";
import Image from "next/image";
import Button from "@/components/ui/Button";
import AboutSection from "@/components/AboutSection";
import FestivalsSection from "@/components/FestivalsSection";
import OrganizationSection from "@/components/OrganizationSection";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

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
            {t("Adyar Sri Veeranjaneya Swamy Temple", "ಅಡ್ಯಾರ್ ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ")}
          </h1>
          <p className="text-lg md:text-2xl text-[var(--color-light-cream)] mb-12 font-medium tracking-wide drop-shadow-md max-w-3xl mx-auto">
            {t("A Sacred Center of Devotion, Strength, and Spiritual Harmony", "ಭಕ್ತಿ, ಶಕ್ತಿ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಸಾಮರಸ್ಯದ ಪವಿತ್ರ ಕೇಂದ್ರ")}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Button href="/poojas" variant="primary">
              {t("Book Seva", "ಸೇವೆ ಬುಕ್ ಮಾಡಿ")}
            </Button>
            <Button href="/donation" variant="outline" className="bg-black/20 backdrop-blur-sm border-white hover:bg-transparent text-white hover:text-[var(--color-text-dark)] hover:border-white">
              {t("Make a Donation", "ದೇಣಿಗೆ ನೀಡಿ")}
            </Button>
          </div>
        </div>
      </section>
      <AboutSection />
      <OrganizationSection />
      <FestivalsSection />
    </div>
  );
}
