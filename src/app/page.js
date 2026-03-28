"use client";
import Image from "next/image";
import Button from "@/components/ui/Button";
import AboutSection from "@/components/AboutSection";
import TimingsSection from "@/components/TimingsSection";
import FestivalsSection from "@/components/FestivalsSection";
import OrganizationSection from "@/components/OrganizationSection";
import EventSection from "@/components/EventSection";
import LocationSection from "@/components/LocationSection";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[100vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Masked Blend */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_85%,transparent)]">
            <Image
              src="/images/6.jpeg"
              alt="Temple Background"
              fill
              className="object-cover object-center"
              priority
            />
            {/* <video autoPlay loop muted className="absolute inset-0 w-full h-full object-cover object-center z-10">
              <source src="/videos/hero videos/logo.mp4" type="video/mp4" />
            </video> */}
            <video autoPlay loop muted className="absolute inset-0 w-full h-full object-cover object-center top-0 bottom-30 z-0">
              <source src="/videos/hero-videos/heropage.mp4" type="video/mp4" />
            </video>
          </div>
          {/* Layered Overlays for Text Contrast and Vibrancy */}
          <div className="absolute inset-0 bg-[var(--color-saffron)]/10 mix-blend-overlay z-10"></div>
          <div className="absolute inset-0 bg-black/20 z-10"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-32 md:mt-40">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-8 drop-shadow-2xl">
            {t("Adyar Sri Veeranjaneya Swamy Temple", "ಅಡ್ಯಾರ್ ಶ್ರೀ ವೀರಾಂಜನೇಯ ಸ್ವಾಮಿ ದೇವಸ್ಥಾನ", "अड्यार श्री वीरान्जनेय स्वामी मंदिर")}
          </h1>
          <p className="text-xl md:text-xl text-[var(--color-light-cream)] mb-12 font-medium drop-shadow-md max-w-3xl mx-auto">
            {t("A Sacred Center of Devotion, Strength, and Spiritual Harmony", "ಭಕ್ತಿ, ಶಕ್ತಿ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಸಾಮರಸ್ಯದ ಪವಿತ್ರ ಕೇಂದ್ರ", "भक्ति, शक्ति और आध्यात्मिक सद्भाव का एक पवित्र केंद्र")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Button href="/poojas" variant="primary">
              {t("Book Seva", "ಸೇವೆ ಬುಕ್ ಮಾಡಿ", "सेवा बुक करें")}
            </Button>
            <Button href="/donation" variant="outline" className="bg-black/20 backdrop-blur-sm border-white hover:bg-transparent text-white hover:text-[var(--color-text-dark)] hover:border-white">
              {t("Make a Donation", "ದೇಣಿಗೆ ನೀಡಿ", "दान करें")}
            </Button>
          </div>
        </div>
      </section>
      <AboutSection />
      <TimingsSection />
      <EventSection />
      <FestivalsSection />
      <OrganizationSection />
      <LocationSection />
    </div>
  );
}
